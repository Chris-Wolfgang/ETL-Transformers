using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Coyote.Specifications;
using Wolfgang.Etl.Transformers;

namespace Wolfgang.Etl.Transformers.Tests.Concurrency;

/// <summary>
/// Concurrency scenarios shared by the Coyote systematic entry points
/// (<see cref="CoyoteEntryPoints"/>) and the xunit stress wrappers
/// (<c>ConcurrencyStressTests</c>). Each asserts its invariant with
/// <see cref="Specification"/>'s Assert helper, which fails both under Coyote's
/// model checker and on the real scheduler.
/// </summary>
internal static class Scenarios
{
    private const int ItemCount = 20;


    /// <summary>
    /// The same transformer instance is enumerated by two tasks at once. Each call to
    /// <c>TransformAsync</c> must yield an independent sequence, so both consumers must see
    /// every expected item with no interference.
    /// </summary>
    public static async Task TwoConcurrentEnumerationsAsync()
    {
        var transformer = new WhereTransformer<int>(i => i % 2 == 0);

        async Task<long> ConsumeAsync()
        {
            long count = 0;
            await foreach (var _ in transformer.TransformAsync(RangeAsync(ItemCount)).ConfigureAwait(false))
            {
                count++;
            }

            return count;
        }

        var first = ConsumeAsync();
        var second = ConsumeAsync();
        var results = await Task.WhenAll(first, second).ConfigureAwait(false);

        Specification.Assert(
            results[0] == ItemCount / 2 && results[1] == ItemCount / 2,
            "Concurrent enumerations of one transformer must each see all matching items.");
    }


    /// <summary>
    /// The BufferedTransformer runs a background producer feeding a channel that the consumer
    /// drains — the most concurrency-sensitive transformer. Every item must arrive exactly once,
    /// under any interleaving, with no deadlock.
    /// </summary>
    public static async Task BufferedProducerConsumerAsync()
    {
        var buffered = new BufferedTransformer<int>(4);

        long count = 0;
        long sum = 0;
        await foreach (var item in buffered.TransformAsync(RangeAsync(ItemCount)).ConfigureAwait(false))
        {
            count++;
            sum += item;
        }

        Specification.Assert(count == ItemCount, "Buffered pipeline must yield every item exactly once.");
        Specification.Assert(sum == ItemCount * (ItemCount - 1) / 2, "Buffered pipeline must preserve item values.");
    }


    /// <summary>
    /// Cancellation arrives while a buffered pipeline is being enumerated: the consumer cancels the
    /// token after reading the first item, while the background producer is still filling the
    /// channel, so cancellation races the producer. Whatever the interleaving, the enumeration must end
    /// with <see cref="System.OperationCanceledException"/> (the source has more items than the
    /// buffer holds, so it cannot complete) rather than run to the end or deadlock; Coyote's
    /// deadlock detector fails the test if the producer/consumer hangs (issue #866).
    /// </summary>
    public static async Task CancellationDuringEnumerationAsync()
    {
        using var cts = new CancellationTokenSource();
        var buffered = new BufferedTransformer<int>(4);

        long count = 0;

        // The local function captures the token and a delegate bound to Cancel, not the
        // CancellationTokenSource the using disposes (InspectCode AccessToDisposedClosure).
        var token = cts.Token;
        System.Action cancel = cts.Cancel;

        async Task EnumerateAsync()
        {
            await foreach (var _ in buffered.TransformAsync(RangeAsync(ItemCount))
                .WithCancellation(token)
                .ConfigureAwait(false))
            {
                count++;
                if (count == 1)
                {
                    cancel();
                }
            }
        }

        // Observed through the task's state rather than a try/catch: an async method that
        // throws OperationCanceledException ends Canceled, and no line here is reachable only
        // when the enumeration (wrongly) runs to its end.
        var enumeration = EnumerateAsync();
        await Task.WhenAny(enumeration).ConfigureAwait(false);
        var cancelled = enumeration.IsCanceled;

        Specification.Assert(count >= 1, "The first item must be read before cancellation is requested.");
        Specification.Assert(cancelled, "Cancellation during buffered enumeration must end it with OperationCanceledException.");
        Specification.Assert(count < ItemCount, "A cancelled buffered enumeration must not run to the end of the source.");
    }


    /// <summary>
    /// Companion to <see cref="CancellationDuringEnumerationAsync"/>: the token is cancelled only
    /// after the enumeration has completed. The enumeration must complete normally with every
    /// item, and the late cancellation must not throw from or disturb the finished pipeline. No
    /// <see cref="System.OperationCanceledException"/> is caught, so a spurious one fails the
    /// scenario (issue #866).
    /// </summary>
    public static async Task EnumerationBeforeLateCancellationAsync()
    {
        using var cts = new CancellationTokenSource();
        var buffered = new BufferedTransformer<int>(4);

        long count = 0;
        await foreach (var _ in buffered.TransformAsync(RangeAsync(ItemCount))
            .WithCancellation(cts.Token)
            .ConfigureAwait(false))
        {
            count++;
        }

        cts.Cancel();

        Specification.Assert(count == ItemCount, "An enumeration that is not cancelled must yield every item.");
    }


    private static async IAsyncEnumerable<int> RangeAsync(int count)
    {
        for (var i = 0; i < count; i++)
        {
            // A real suspension point per item so MoveNextAsync completes asynchronously:
            // the concurrent consumers actually interleave and Coyote can schedule between
            // yields. Without it every yield completes synchronously and the "concurrent"
            // enumerations just run one after another, exploring no overlap.
            await Task.Yield();
            yield return i;
        }
    }
}
