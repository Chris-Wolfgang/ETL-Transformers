using System.Threading.Tasks;
using Xunit;

namespace Wolfgang.Etl.Transformers.Tests.Concurrency;

/// <summary>
/// Fast xunit smoke over the concurrency <see cref="Scenarios"/>: runs each scenario many
/// times on the real scheduler so a race that reproduces easily is caught in normal CI.
/// The exhaustive systematic exploration is the weekly Coyote workflow via
/// <see cref="CoyoteEntryPoints"/>.
/// </summary>
[Trait("Category", "Concurrency")]
public sealed class ConcurrencyStressTests
{
    private const int Repetitions = 50;


    [Fact]
    public async Task ConcurrentEnumerations_do_not_interfere()
    {
        for (var i = 0; i < Repetitions; i++)
        {
            await Scenarios.TwoConcurrentEnumerationsAsync();
        }
    }


    [Fact]
    public async Task BufferedProducerConsumer_yields_every_item()
    {
        for (var i = 0; i < Repetitions; i++)
        {
            await Scenarios.BufferedProducerConsumerAsync();
        }
    }


    [Fact]
    public async Task CancellationDuringEnumeration_ends_with_OperationCanceledException_without_deadlock()
    {
        for (var i = 0; i < Repetitions; i++)
        {
            await WithinDeadlineAsync(Scenarios.CancellationDuringEnumerationAsync);
        }
    }


    // Companion to the above: the token is cancelled only after the enumeration has finished,
    // which must complete normally with every item (#225, #866).
    [Fact]
    public async Task EnumerationBeforeLateCancellation_completes_normally_without_deadlock()
    {
        for (var i = 0; i < Repetitions; i++)
        {
            await WithinDeadlineAsync(Scenarios.EnumerationBeforeLateCancellationAsync);
        }
    }


    // A deadlock fails the test instead of hanging the run: the real scheduler has no
    // deadlock detector, so each repetition gets a generous deadline. The scenario is started
    // here, so the awaited task is one this method began (VSTHRD003).
    private static async Task WithinDeadlineAsync(System.Func<Task> startScenario)
    {
        var scenario = startScenario();
        var finished = await Task.WhenAny(scenario, Task.Delay(Deadline));

        Assert.Same(scenario, finished);
        await scenario;
    }


    private static readonly System.TimeSpan Deadline = System.TimeSpan.FromSeconds(30);
}
