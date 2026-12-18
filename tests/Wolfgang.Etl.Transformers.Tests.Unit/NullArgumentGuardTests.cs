using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Etl.Abstractions;
using Xunit;
using static Wolfgang.Etl.Transformers.Tests.Unit.TestHelpers;



namespace Wolfgang.Etl.Transformers.Tests.Unit;

/// <summary>
/// The eager null guards on the token overload of <c>TransformAsync</c> and on every options
/// constructor and options operator. The guards run on every call, so line coverage shows them
/// covered; these tests assert their effect, so removing one (which turns an eager
/// <see cref="ArgumentNullException"/> into a deferred <see cref="NullReferenceException"/>)
/// fails a test (issue #863).
/// </summary>
public class NullArgumentGuardTests
{
    public static TheoryData<string> TokenOverloadCases() => new()
    {
        "Where", "Select", "SelectMany", "Distinct", "DistinctBy", "Take", "Skip",
        "TakeWhile", "SkipWhile", "Chunk", "Cast", "OfType", "ProgressReporting",
        "Buffered", "Throttle",
    };



    [Theory]
    [MemberData(nameof(TokenOverloadCases))]
    public void TransformAsync_with_a_token_when_items_is_null_throws_eagerly_naming_items(string name)
    {
        var call = BuildTokenOverloadCall(name);

        var exception = Assert.Throws<ArgumentNullException>(call);

        Assert.Equal
        (
            "items",
            exception.ParamName
        );
    }



    public static TheoryData<string> OptionsConstructorCases() => new()
    {
        "Where-sync", "Where-async", "Select-sync", "Select-async",
        "SelectMany-sync", "SelectMany-async", "Distinct", "DistinctBy",
        "TakeWhile-sync", "TakeWhile-async", "SkipWhile-sync", "SkipWhile-async", "Cast",
    };



    [Theory]
    [MemberData(nameof(OptionsConstructorCases))]
    public void Options_constructor_when_options_is_null_throws_naming_options(string name)
    {
        var exception = Assert.Throws<ArgumentNullException>(BuildOptionsConstructorCall(name));

        Assert.Equal
        (
            "options",
            exception.ParamName
        );
    }



    [Theory]
    [MemberData(nameof(OptionsConstructorCases))]
    public void Options_operator_when_options_is_null_throws_naming_options(string name)
    {
        var exception = Assert.Throws<ArgumentNullException>(BuildOptionsOperatorCall(name));

        Assert.Equal
        (
            "options",
            exception.ParamName
        );
    }



    private static Func<object> BuildTokenOverloadCall(string name)
    {
        IAsyncEnumerable<int> items = null!;
        var token = CancellationToken.None;

        return name switch
        {
            "Where" => () => new WhereTransformer<int>(_ => true).TransformAsync(items, token),
            "Select" => () => new SelectTransformer<int, int>(i => i).TransformAsync(items, token),
            "SelectMany" => () => new SelectManyTransformer<int, int>(i => new[] { i }).TransformAsync(items, token),
            "Distinct" => () => new DistinctTransformer<int>().TransformAsync(items, token),
            "DistinctBy" => () => new DistinctByTransformer<int, int>(i => i).TransformAsync(items, token),
            "Take" => () => new TakeTransformer<int>(1).TransformAsync(items, token),
            "Skip" => () => new SkipTransformer<int>(1).TransformAsync(items, token),
            "TakeWhile" => () => new TakeWhileTransformer<int>(_ => true).TransformAsync(items, token),
            "SkipWhile" => () => new SkipWhileTransformer<int>(_ => false).TransformAsync(items, token),
            "Chunk" => () => new ChunkTransformer<int>(2).TransformAsync(items, token),
            "Cast" => () => new CastTransformer<int, object>().TransformAsync(items, token),
            "OfType" => () => new OfTypeTransformer<int, object>().TransformAsync(items, token),
            "ProgressReporting" => () => new ProgressReportingTransformer<int>(_ => { }).TransformAsync(items, token),
            "Buffered" => () => new BufferedTransformer<int>(2).TransformAsync(items, token),
            _ => () => new ThrottleTransformer<int>(TimeSpan.Zero).TransformAsync(items, token),
        };
    }



    private static Func<object> BuildOptionsConstructorCall(string name)
    {
        DelegateTransformerOptions options = null!;

        return name switch
        {
            "Where-sync" => () => new WhereTransformer<int>(_ => true, options),
            "Where-async" => () => new WhereTransformer<int>(_ => new ValueTask<bool>(true), options),
            "Select-sync" => () => new SelectTransformer<int, int>(i => i, options),
            "Select-async" => () => new SelectTransformer<int, int>(i => new ValueTask<int>(i), options),
            "SelectMany-sync" => () => new SelectManyTransformer<int, int>(i => new[] { i }, options),
            "SelectMany-async" => () => new SelectManyTransformer<int, int>(i => ToAsync(new[] { i }), options),
            "Distinct" => () => new DistinctTransformer<int>(null, options),
            "DistinctBy" => () => new DistinctByTransformer<int, int>(i => i, null, options),
            "TakeWhile-sync" => () => new TakeWhileTransformer<int>(_ => true, options),
            "TakeWhile-async" => () => new TakeWhileTransformer<int>(_ => new ValueTask<bool>(true), options),
            "SkipWhile-sync" => () => new SkipWhileTransformer<int>(_ => false, options),
            "SkipWhile-async" => () => new SkipWhileTransformer<int>(_ => new ValueTask<bool>(false), options),
            _ => () => new CastTransformer<int, object>(options),
        };
    }



    private static Func<object> BuildOptionsOperatorCall(string name)
    {
        var pipeline = EtlPipeline
            .Create()
            .From(ToAsync(new[] { 1, 2, 3 }));
        DelegateTransformerOptions options = null!;

        return name switch
        {
            "Where-sync" => () => pipeline.Where(_ => true, options),
            "Where-async" => () => pipeline.Where(_ => new ValueTask<bool>(true), options),
            "Select-sync" => () => pipeline.Select(i => i, options),
            "Select-async" => () => pipeline.Select(i => new ValueTask<int>(i), options),
            "SelectMany-sync" => () => pipeline.SelectMany(i => new[] { i }, options),
            "SelectMany-async" => () => pipeline.SelectMany(i => ToAsync(new[] { i }), options),
            "Distinct" => () => pipeline.Distinct(null, options),
            "DistinctBy" => () => pipeline.DistinctBy(i => i, null, options),
            "TakeWhile-sync" => () => pipeline.TakeWhile(_ => true, options),
            "TakeWhile-async" => () => pipeline.TakeWhile(_ => new ValueTask<bool>(true), options),
            "SkipWhile-sync" => () => pipeline.SkipWhile(_ => false, options),
            "SkipWhile-async" => () => pipeline.SkipWhile(_ => new ValueTask<bool>(false), options),
            _ => () => pipeline.Cast<int, object>(options),
        };
    }
}
