using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Xunit;
using static Wolfgang.Etl.Transformers.Tests.Unit.TestHelpers;



namespace Wolfgang.Etl.Transformers.Tests.Unit;

/// <summary>
/// The token overload of every transformer observes the token itself, not only by handing it to
/// the source with <c>WithCancellation</c>. A source that ignores the token (a plain async iterator
/// with no <c>[EnumeratorCancellation]</c> parameter) must not be drained after cancellation
/// (issues #209, #813). Regression: remove the <c>token.ThrowIfCancellationRequested()</c> calls
/// from a transformer's iterator and its cases here complete normally instead of throwing.
/// </summary>
public class TokenObservedOverNonCooperativeSourceTests
{
    private const int SourceLength = 10;

    private const int CancelOnPull = 3;



    public static TheoryData<string> Cases() => new()
    {
        "Select-sync", "Select-async",
        "Where-sync", "Where-async",
        "SelectMany-sync", "SelectMany-async",
        "Cast", "OfType",
        "Distinct", "DistinctBy",
        "Skip", "SkipWhile-sync", "SkipWhile-async",
        "Take", "TakeWhile-sync", "TakeWhile-async",
        "Chunk",
        "ProgressReporting-sync", "ProgressReporting-async",
        "Throttle",
    };



    [Theory]
    [MemberData(nameof(Cases))]
    public async Task TransformAsync_when_token_is_pre_cancelled_pulls_zero_items_from_source(string name)
    {
        using var cts = new CancellationTokenSource();
        cts.Cancel();
        var source = new TokenIgnoringSource(cancelOnPull: null, cts);

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            () => Build(name)(source.Enumerate(), cts.Token)
        );

        Assert.Equal(0, source.PullCount);
    }



    [Theory]
    [MemberData(nameof(Cases))]
    public async Task TransformAsync_when_token_is_cancelled_mid_run_stops_pulling_from_source(string name)
    {
        using var cts = new CancellationTokenSource();
        var source = new TokenIgnoringSource(CancelOnPull, cts);

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            () => Build(name)(source.Enumerate(), cts.Token)
        );

        Assert.Equal(CancelOnPull, source.PullCount);
    }



    [Fact]
    public async Task SelectMany_with_a_sync_selector_stops_a_long_inner_sequence_when_the_token_is_cancelled()
    {
        // The token is cancelled while the inner sequence of the first (and only) outer item is
        // being read, so only a check between inner items can observe it (issue #861).
        using var cts = new CancellationTokenSource();
        var innerPulls = 0;

        // The projection captures the Cancel delegate, not the source the using disposes, so it
        // holds no reference that could outlive the using scope.
        Action cancel = cts.Cancel;

        // A projection rather than an iterator method, so no line of the test double is left
        // unreached when the transformer stops the inner sequence early.
        var inner = Enumerable
            .Range(0, 1000)
            .Select
            (
                i =>
                {
                    innerPulls++;
                    if (innerPulls == CancelOnPull)
                    {
                        cancel();
                    }

                    return i;
                }
            );

        var sut = new SelectManyTransformer<int, int>(_ => inner);

        await Assert.ThrowsAnyAsync<OperationCanceledException>
        (
            () => Drain(sut)(ToAsync(new[] { 1 }), cts.Token)
        );

        Assert.Equal(CancelOnPull, innerPulls);
    }



    private static Func<IAsyncEnumerable<int>, CancellationToken, Task> Drain<TOut>(ITransformWithCancellationAsync<int, TOut> sut)
        where TOut : notnull
        => async (items, token) =>
        {
            await foreach (var _ in sut.TransformAsync(items, token))
            {
            }
        };



    private static Func<IAsyncEnumerable<int>, CancellationToken, Task> Build(string name) => name switch // the final arm is "ProgressReporting-async"
    {
        "Select-sync" => Drain(new SelectTransformer<int, int>(i => i)),
        "Select-async" => Drain(new SelectTransformer<int, int>(i => new ValueTask<int>(i))),
        "Where-sync" => Drain(new WhereTransformer<int>(_ => true)),
        "Where-async" => Drain(new WhereTransformer<int>(_ => new ValueTask<bool>(true))),
        "SelectMany-sync" => Drain(new SelectManyTransformer<int, int>(i => new[] { i })),
        // The inner sequence ignores the token too: a cooperative inner sequence (ToAsync) would
        // throw on its own and hide a missing per-item check in the transformer (issue #865).
        "SelectMany-async" => Drain(new SelectManyTransformer<int, int>(TokenIgnoringSingle)),
        "Cast" => Drain(new CastTransformer<int, int>()),
        "OfType" => Drain(new OfTypeTransformer<int, int>()),
        "Distinct" => Drain(new DistinctTransformer<int>()),
        "DistinctBy" => Drain(new DistinctByTransformer<int, int>(i => i)),
        "Skip" => Drain(new SkipTransformer<int>(1)),
        "SkipWhile-sync" => Drain(new SkipWhileTransformer<int>(_ => false)),
        "SkipWhile-async" => Drain(new SkipWhileTransformer<int>(_ => new ValueTask<bool>(false))),
        "Take" => Drain(new TakeTransformer<int>(SourceLength)),
        "TakeWhile-sync" => Drain(new TakeWhileTransformer<int>(_ => true)),
        "TakeWhile-async" => Drain(new TakeWhileTransformer<int>(_ => new ValueTask<bool>(true))),
        "Chunk" => Drain(new ChunkTransformer<int>(SourceLength)),
        "ProgressReporting-sync" => Drain(new ProgressReportingTransformer<int>(_ => { })),
        // A zero interval never delays, so only the per-item check can observe the token (#861).
        "Throttle" => Drain(new ThrottleTransformer<int>(TimeSpan.Zero)),
        _ => Drain(new ProgressReportingTransformer<int>(_ => default)),
    };



    // An inner sequence with no [EnumeratorCancellation] token, so the token handed to its
    // enumerator reaches nothing.
    private static async IAsyncEnumerable<int> TokenIgnoringSingle(int item)
    {
        await Task.Yield();
        yield return item;
    }



    // A source with no [EnumeratorCancellation] token: WithCancellation reaches nothing, so only the
    // transformer's own checks can stop it. It cancels the token itself when it hands out item
    // number cancelOnPull, so the mid-run case needs no timing.
    private sealed class TokenIgnoringSource
    {
        private readonly int? _cancelOnPull;

        private readonly CancellationTokenSource _cts;



        public TokenIgnoringSource(int? cancelOnPull, CancellationTokenSource cts)
        {
            _cancelOnPull = cancelOnPull;
            _cts = cts;
        }



        public int PullCount { get; private set; }



        public async IAsyncEnumerable<int> Enumerate()
        {
            for (var i = 0; i < SourceLength; i++)
            {
                PullCount++;
                if (PullCount == _cancelOnPull)
                {
                    _cts.Cancel();
                }

                yield return i;
                await Task.Yield();
            }
        }
    }
}
