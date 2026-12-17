using System;
using System.Runtime.CompilerServices;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;



namespace Wolfgang.Etl.Transformers;

/// <summary>
/// A transformer that projects each input item to a sequence of zero or more output items
/// and yields the concatenation of all those sequences.
/// </summary>
/// <typeparam name="TSource">The type of items in the input sequence. Must be non-null.</typeparam>
/// <typeparam name="TDestination">The type of items produced by the selector. Must be non-null.</typeparam>
/// <remarks>
/// <para>
/// <see cref="SelectManyTransformer{TSource, TDestination}"/> is the transformer equivalent of
/// LINQ's <see cref="System.Linq.Enumerable.SelectMany{TSource, TResult}(System.Collections.Generic.IEnumerable{TSource}, System.Func{TSource, System.Collections.Generic.IEnumerable{TResult}})"/>:
/// it flattens a one-to-many projection into a single output stream.
/// </para>
/// <para>
/// Two constructors are provided:
/// </para>
/// <list type="bullet">
///   <item><description>A synchronous selector returning <see cref="IEnumerable{T}"/> for in-memory expansions.</description></item>
///   <item><description>An asynchronous selector returning <see cref="IAsyncEnumerable{T}"/> for streamed expansions such as a paged database query or a chunked HTTP response.</description></item>
/// </list>
/// <para>
/// Output is emitted depth-first: all items produced by the selector for the first input item
/// are yielded before any items produced for the second input item, and so on.
/// </para>
/// <para>
/// This type implements <see cref="ITransformWithCancellationAsync{TSource, TDestination}"/> - no progress, no
/// <c>SkipItemCount</c>/<c>MaximumItemCount</c> limits (unrelated to
/// <see cref="ItemErrorAction.Skip"/>, which the error policy uses to drop a failing item) - to keep
/// the hot loop minimal. Compose with dedicated transformers when those concerns are needed.
/// </para>
/// <para>
/// By default, exceptions thrown by the selector or by enumerating the returned sequence propagate
/// to the caller. Pass a <see cref="DelegateTransformerOptions"/> whose
/// <see cref="DelegateTransformerOptions.ErrorPolicy"/> returns <see cref="ItemErrorAction.Skip"/>
/// to abandon the failing source item's expansion and continue with the next one instead; results
/// already yielded from that item are kept, the item is counted once in
/// <see cref="CurrentErrorItemCount"/>, and both the selector call and the enumeration of what it
/// returned are covered. If the selector returns <see langword="null"/> a <see cref="NullReferenceException"/>
/// will be raised on iteration, matching the behaviour of LINQ's
/// <see cref="System.Linq.Enumerable.SelectMany{TSource, TResult}(System.Collections.Generic.IEnumerable{TSource}, System.Func{TSource, System.Collections.Generic.IEnumerable{TResult}})"/>.
/// </para>
/// <para>
/// With the default options, both constructors behave like LINQ's <c>SelectMany</c>: the same
/// items in the same order, and the same exception when something fails, whether it is thrown by
/// the selector, by the inner sequence's <c>MoveNext</c> or <c>Current</c>, or by its disposal. As
/// with a <see langword="foreach"/> loop, an exception from disposing the inner sequence replaces
/// one that was already propagating. Only <see cref="ItemErrorAction.Skip"/> departs from this:
/// a cleanup error on an item the policy skipped is ignored, so that it cannot end the run.
/// </para>
/// </remarks>
/// <example>
/// <code>
///     // synchronous fan-out: each Order yields all of its OrderLines
///     var lines = new SelectManyTransformer&lt;Order, OrderLine&gt;(o =&gt; o.Lines);
///
///     // asynchronous fan-out: each customer id yields a paged stream of related orders
///     var orders = new SelectManyTransformer&lt;int, Order&gt;
///     (
///         id =&gt; orderService.StreamForCustomerAsync(id)
///     );
/// </code>
/// </example>
public sealed class SelectManyTransformer<TSource, TDestination> : ITransformWithCancellationAsync<TSource, TDestination>, IReportsItemErrors
    where TSource : notnull
    where TDestination : notnull
{
    private readonly Func<TSource, IEnumerable<TDestination>>? _syncSelector;
    private readonly Func<TSource, IAsyncEnumerable<TDestination>>? _asyncSelector;
    private readonly ItemErrorCounter _errors;



    /// <summary>
    /// Initializes a new instance with a synchronous selector that returns an
    /// <see cref="IEnumerable{T}"/> for each input item.
    /// </summary>
    /// <param name="selector">A function that maps each input item to zero or more output items.</param>
    /// <exception cref="ArgumentNullException"><paramref name="selector"/> is <see langword="null"/>.</exception>
    public SelectManyTransformer(Func<TSource, IEnumerable<TDestination>> selector)
        : this(selector, DelegateTransformerOptions.Default)
    {
    }



    /// <summary>
    /// Initializes a new instance with a synchronous selector function and an error policy.
    /// </summary>
    /// <param name="selector">A function that expands each input item into a sequence.</param>
    /// <param name="options">
    /// Controls what happens when <paramref name="selector"/> throws, either when it is called or
    /// while the sequence it returned is being enumerated.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="selector"/> or <paramref name="options"/> is <see langword="null"/>.
    /// </exception>
    public SelectManyTransformer
    (
        Func<TSource, IEnumerable<TDestination>> selector,
        DelegateTransformerOptions options
    )
    {
        ArgumentNullException.ThrowIfNull(selector);
        ArgumentNullException.ThrowIfNull(options);

        _syncSelector = selector;
        _errors = new ItemErrorCounter(options);
    }



    /// <summary>
    /// Initializes a new instance with an asynchronous selector that returns an
    /// <see cref="IAsyncEnumerable{T}"/> for each input item.
    /// </summary>
    /// <param name="selector">
    /// A function that maps each input item to an asynchronous sequence of zero or more output items.
    /// Useful for streamed inner expansions such as paged database queries.
    /// </param>
    /// <exception cref="ArgumentNullException"><paramref name="selector"/> is <see langword="null"/>.</exception>
    public SelectManyTransformer(Func<TSource, IAsyncEnumerable<TDestination>> selector)
        : this(selector, DelegateTransformerOptions.Default)
    {
    }



    /// <summary>
    /// Initializes a new instance with an asynchronous selector function and an error policy.
    /// </summary>
    /// <param name="selector">
    /// A function that expands each input item into an asynchronous sequence.
    /// </param>
    /// <param name="options">
    /// Controls what happens when <paramref name="selector"/> throws, either when it is called or
    /// while the sequence it returned is being enumerated.
    /// </param>
    /// <exception cref="ArgumentNullException">
    /// <paramref name="selector"/> or <paramref name="options"/> is <see langword="null"/>.
    /// </exception>
    public SelectManyTransformer
    (
        Func<TSource, IAsyncEnumerable<TDestination>> selector,
        DelegateTransformerOptions options
    )
    {
        ArgumentNullException.ThrowIfNull(selector);
        ArgumentNullException.ThrowIfNull(options);

        _asyncSelector = selector;
        _errors = new ItemErrorCounter(options);
    }



    /// <summary>
    /// The number of source items abandoned so far because the selector threw and the error policy
    /// returned <see cref="ItemErrorAction.Skip"/>.
    /// </summary>
    /// <remarks>
    /// Counts source items, not expanded results, and is per run:
    /// it restarts at zero when a new enumeration begins while no other one is active. A source item whose failure aborted the run is not counted,
    /// because the exception is re-thrown instead.
    /// </remarks>
    public int CurrentErrorItemCount => _errors.Count;



    /// <summary>
    /// Asynchronously yields the concatenation of the per-item sequences produced by the
    /// configured selector.
    /// </summary>
    /// <param name="items">The asynchronous source sequence.</param>
    /// <returns>An asynchronous flattened sequence of items produced by the selector.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="items"/> is <see langword="null"/>.</exception>
    public IAsyncEnumerable<TDestination> TransformAsync(IAsyncEnumerable<TSource> items)
    {
        ArgumentNullException.ThrowIfNull(items);

        return _syncSelector is not null
            ? FlattenWithSyncSelectorAsync(items, _syncSelector)
            : FlattenWithAsyncSelectorAsync(items, _asyncSelector!);
    }



    /// <summary>
    /// Transforms <paramref name="items"/> like the overload without a token, and forwards
    /// <paramref name="token"/> to the stages above this one and to the source.
    /// </summary>
    /// <param name="items">The sequence to transform.</param>
    /// <param name="token">A token that cancels the enumeration, including the source.</param>
    /// <returns>The transformed sequence.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="items"/> is <see langword="null"/>.</exception>
    public IAsyncEnumerable<TDestination> TransformAsync(IAsyncEnumerable<TSource> items, CancellationToken token)
    {
        ArgumentNullException.ThrowIfNull(items);

        return _syncSelector is not null
            ? FlattenWithSyncSelectorAsync(items, _syncSelector, token: token)
            : FlattenWithAsyncSelectorAsync(items, _asyncSelector!, token: token);
    }



    // The two `ReSharper disable once` lines inside the loop are deliberate: InspectCode reads
    // IEnumerator<T>.Current as possibly null although TDestination is notnull and the
    // compiler agrees it is not, and flags both the read and the yield of that value. No
    // spelling of the read avoids the finding, and a null-forgiving operator only trades it
    // for two redundancy findings. Current is read inside the try, as in the asynchronous
    // path, so an exception from it goes through the error policy. The explanation sits
    // here, outside the body, because the method is at the MA0051 length limit.
    // Both flatten methods observe the token themselves before the first pull and per item, not
    // only through WithCancellation: a source that ignores the token would otherwise be drained
    // after cancellation (issues #209, #813).
    private async IAsyncEnumerable<TDestination> FlattenWithSyncSelectorAsync
    (
        IAsyncEnumerable<TSource> items,
        Func<TSource, IEnumerable<TDestination>> selector,
        [EnumeratorCancellation] CancellationToken token = default
    )
    {
        using var run = _errors.BeginRun();
        var itemNumber = 0L;
        token.ThrowIfCancellationRequested();

        await foreach (var item in items.WithCancellation(token).ConfigureAwait(continueOnCapturedContext: false))
        {
            token.ThrowIfCancellationRequested();
            itemNumber++;

            var enumerator = TryGetEnumerator(selector, item, itemNumber);
            if (enumerator is null)
            {
                continue;
            }

            var failureSkipped = false;
            try
            {
                while (true)
                {
                    // Per inner item: a long or unbounded inner sequence must stay interruptible.
                    token.ThrowIfCancellationRequested();
                    TDestination current;
                    try
                    {
                        if (!enumerator.MoveNext())
                        {
                            break;
                        }
                        // ReSharper disable once AssignNullToNotNullAttribute
                        current = enumerator.Current;
                    }
                    catch (Exception exception) when (exception is not OperationCanceledException)
                    {
                        if (_errors.Handle(itemNumber, exception) == ItemErrorAction.Skip)
                        {
                            failureSkipped = true;
                            break;
                        }

                        throw;
                    }

                    // ReSharper disable once AssignNullToNotNullAttribute
                    yield return current;
                }
            }
            finally
            {
                DisposeAfterItem(enumerator, failureSkipped);
            }
        }
    }



    private async IAsyncEnumerable<TDestination> FlattenWithAsyncSelectorAsync
    (
        IAsyncEnumerable<TSource> items,
        Func<TSource, IAsyncEnumerable<TDestination>> selector,
        [EnumeratorCancellation] CancellationToken token = default
    )
    {
        using var run = _errors.BeginRun();

        var itemNumber = 0L;
        token.ThrowIfCancellationRequested();

        await foreach (var item in items.WithCancellation(token).ConfigureAwait(continueOnCapturedContext: false))
        {
            token.ThrowIfCancellationRequested();
            itemNumber++;

            var enumerator = TryGetAsyncEnumerator(selector, item, itemNumber, token);
            if (enumerator is null)
            {
                continue;
            }

            var failureSkipped = false;
            try
            {
                while (true)
                {
                    TDestination current;
                    try
                    {
                        if (!await enumerator.MoveNextAsync().ConfigureAwait(continueOnCapturedContext: false))
                        {
                            break;
                        }

                        current = enumerator.Current;
                    }
                    catch (Exception exception) when (exception is not OperationCanceledException)
                    {
                        if (_errors.Handle(itemNumber, exception) == ItemErrorAction.Skip)
                        {
                            failureSkipped = true;
                            break;
                        }

                        throw;
                    }

                    yield return current;
                }
            }
            finally
            {
                await DisposeAfterItemAsync(enumerator, failureSkipped)
                    .ConfigureAwait(continueOnCapturedContext: false);
            }
        }
    }



    // The selector's sequence is usually lazy, so a throw can surface here or on a later
    // MoveNext. The enumerator is therefore driven by hand by the caller: a try/catch cannot wrap
    // the yield, because a C# async iterator cannot resume after it throws. Returns null when the
    // error policy skips the item; rethrows otherwise.
    private IEnumerator<TDestination>? TryGetEnumerator
    (
        Func<TSource, IEnumerable<TDestination>> selector,
        TSource item,
        long itemNumber
    )
    {
        try
        {
            return selector(item).GetEnumerator();
        }
        catch (Exception exception) when (exception is not OperationCanceledException)
        {
            if (_errors.Handle(itemNumber, exception) == ItemErrorAction.Skip)
            {
                return null;
            }

            throw;
        }
    }



    // The asynchronous counterpart of TryGetEnumerator, with the same skip-or-rethrow rule.
    private IAsyncEnumerator<TDestination>? TryGetAsyncEnumerator
    (
        Func<TSource, IAsyncEnumerable<TDestination>> selector,
        TSource item,
        long itemNumber,
        CancellationToken token
    )
    {
        try
        {
            return selector(item).GetAsyncEnumerator(token);
        }
        catch (Exception exception) when (exception is not OperationCanceledException)
        {
            if (_errors.Handle(itemNumber, exception) == ItemErrorAction.Skip)
            {
                return null;
            }

            throw;
        }
    }



    /// <summary>
    /// Disposes the inner enumerator once a source item is finished with, deciding whether a
    /// failure from the cleanup itself may escape.
    /// </summary>
    /// <param name="enumerator">The inner enumerator to dispose.</param>
    /// <param name="failureSkipped">
    /// Whether the error policy chose <see cref="ItemErrorAction.Skip"/> for a failure on this item.
    /// </param>
    /// <remarks>
    /// Only after a <see cref="ItemErrorAction.Skip"/> is a cleanup error swallowed: letting it
    /// escape would end the run and defeat the skip just honoured, and putting it through the
    /// policy again would count the same source item twice. In every other case it propagates,
    /// exactly as with LINQ's <c>SelectMany</c> or a <see langword="foreach"/> loop: on an item that
    /// did not fail it surfaces unchanged, and when the item failed and the policy chose
    /// <see cref="ItemErrorAction.Abort"/>, it replaces the exception that was propagating.
    /// </remarks>
    private static void DisposeAfterItem(IEnumerator<TDestination> enumerator, bool failureSkipped)
    {
        try
        {
            enumerator.Dispose();
        }
        catch when (failureSkipped)
        {
            // Deliberately ignored: this item was skipped by the error policy, so a cleanup error
            // must neither end the run nor be counted a second time.
        }
    }



    /// <summary>
    /// The asynchronous counterpart of <see cref="DisposeAfterItem"/>, applying the same rule.
    /// </summary>
    /// <param name="enumerator">The inner enumerator to dispose.</param>
    /// <param name="failureSkipped">
    /// Whether the error policy chose <see cref="ItemErrorAction.Skip"/> for a failure on this item.
    /// </param>
    private static async ValueTask DisposeAfterItemAsync
    (
        IAsyncEnumerator<TDestination> enumerator,
        bool failureSkipped
    )
    {
        try
        {
            await enumerator.DisposeAsync().ConfigureAwait(continueOnCapturedContext: false);
        }
        catch when (failureSkipped)
        {
            // Deliberately ignored: this item was skipped by the error policy, so a cleanup error
            // must neither end the run nor be counted a second time.
        }
    }
}
