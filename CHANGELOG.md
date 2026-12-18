# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Changed

### Deprecated

### Removed

### Fixed

### Security


## [0.10.1] - 2026-12-18

### Fixed

- `Tap(null)` now throws `ArgumentNullException` naming `onItem`, its own parameter, instead of `callback`. (#884)
- The token overload of `ThrottleTransformer` now observes the token per item, so a cancelled run over a source that ignores the token stops instead of draining it when no pacing delay is due; `SelectManyTransformer` with a synchronous selector also checks the token between inner items. (#883)

### Internal

- Update `Wolfgang.Etl.Abstractions` and `Wolfgang.Etl.TestKit` to 0.29.0. No source or test changes were required. (#843)
- `PackageValidationBaselineVersion` advances to 0.10.0 now that the release is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#845)
- Update `Microsoft.Bcl.AsyncInterfaces` and `System.Threading.Channels` to 11.0.1 on the down-level target frameworks. (#855)
- Comments in the source project, tests and benchmarks that named old versions or claimed missing coverage now match the code. (#896)

## [0.10.0] - 2026-12-07

### Fixed

- net5.0 and later no longer pull `Microsoft.Bcl.AsyncInterfaces` and `System.Threading.Channels` 11.0.0, which are in-box there, so net8.0 and net9.0 consumers no longer get two "doesn't support net8.0" build warnings per target from those packages. (#814)
- The token overloads of `Select`, `Where`, `SelectMany`, `Cast`, `OfType`, `Distinct`, `DistinctBy`, `Skip`, `SkipWhile`, `Take`, `TakeWhile`, `Chunk` and `ProgressReporting` now observe the token themselves, before the first pull and per item, so a cancelled run throws `OperationCanceledException` instead of draining a source that ignores the token, matching `PassThrough`, `Throttle` and `Buffered`. (#813)

### Documentation

- XML docs now match the code: a cancelled `BufferedTransformer` completes its channel with the cancellation, `Take`/`Skip` accept a negative count without error, and the `ErrorPolicy` operator summaries name the delegate each one actually guards. (#819)

### Internal

- `PackageValidationBaselineVersion` advances to 0.9.0 now that the package is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#809)
- The NuGet package now carries a package icon (`assets/icon_256.png`, drawn from `assets/icon.svg` in the ETL family style) instead of the default placeholder. (#830)

## [0.9.0] - 2026-11-23

### Added

- The package now also ships a `net11.0` build, and the unit and integration tests run on the .NET 11 runtime. No target framework was removed. (#752)
- Added `DelegateTransformerOptions` overloads to the `IEtlPipeline` operators and a `Chunk(size, progress)` overload. (#774)
- `ThrottleTransformer<T>` exposes its configured pacing interval as `MinInterval`, like `BufferedTransformer<T>.Capacity`, `ChunkTransformer<T>.Size` and `SkipTransformer<T>`/`TakeTransformer<T>.Count`. (#429)
- Every transformer now implements `ITransformWithCancellationAsync`, adding a `TransformAsync(items, token)` overload that forwards the token to the source. The cancellation-aware `Then` overload now composes any chain of this package's transformers, not only `PassThroughTransformer<T>` and `ThrottleTransformer<T>`. (#784)

### Fixed

- Cancelling a `BufferedTransformer` stage now always ends the enumeration with `OperationCanceledException`. Previously the sequence could end quietly instead, depending on the target framework and on whether the source honoured the token by returning early, so a cancelled run could be mistaken for a complete one. (#789)
- An `OperationCanceledException` thrown by a delegate is no longer passed to the per-item `ErrorPolicy`, so cancellation propagates instead of being skipped and counted. (#768)
- `ChunkTransformer<T>` allocates its buffers lazily and its progress count saturates at `int.MaxValue` instead of wrapping negative. (#772)
- **Binary-incompatible (source-compatible):** `Distinct` and `DistinctBy` on `IEtlPipeline<T>` now have an explicit overload without the comparer instead of an optional `comparer = null` parameter, so the overload with the most parameters is the one that carries optional parameters (RS0027). Calls such as `pipeline.Distinct()` and `pipeline.DistinctBy(x => x.Id)` compile unchanged; code that was compiled against the earlier optional-parameter signature should be rebuilt. (#788)
- A token supplied with `WithCancellation` now reaches the source through the LINQ-style transformers instead of stopping at the first one. (#769)
- `CurrentErrorItemCount` is now per run: it restarts at zero when a transformer is enumerated again while no other enumeration of it is active, so re-running a pipeline no longer reports the earlier run's skips in `EtlPipelineProgress.ErrorItemCount`. Enumerations that overlap in time still share one count. (#783)
- `ThrottleTransformer<T>` rejects a `minInterval` longer than `int.MaxValue` milliseconds in its constructor instead of failing mid-enumeration. (#771)
- `ThrottleTransformer<T>` implements `ITransformWithCancellationAsync`, so its pacing delay observes the `EtlPipeline` cancellation token. (#770)

### Documentation

- The `AssemblyVersion` policy is now cited as ETL-Abstractions ADR-0015 (csproj comment and ADR 0004); it was cited as an ADR-0011 that never recorded it. (#782)
- The transformer remarks now say "no `SkipItemCount`/`MaximumItemCount` limits" instead of "no Skip/Max", and the error-policy transformers note that this is unrelated to `ItemErrorAction.Skip`, which they do support. (#425)
- Corrected the quick-start loader call, the allocation claim, the ADR-0009 reference and the cancellation-aware `Then` description. (#773)
- XML doc remarks now list every transformer that accepts `DelegateTransformerOptions` (and every one that does not), drop stale "future transformer" and former-name notes, use a self-contained error-policy example, document `ThrottleTransformer<T>` as `ITransformAsync`-only, and say when `ChunkTransformer<T>` reports progress. (#428)

### Internal

- Updated the `Wolfgang.Etl.Abstractions` dependency to 0.27.0. (#777)
- Updated the `Wolfgang.Etl.Abstractions` dependency (and the `Wolfgang.Etl.TestKit` reference in the examples) to 0.28.0. (#800)
- The unit suite now also runs as a Native AOT executable (`Tests.Aot`, xunit.v3.aot), so a trim or AOT break in the library fails a test instead of shipping; the library grants that test assembly the same `InternalsVisibleTo` access as `Tests.Unit`. (#453)
- `PackageValidationBaselineVersion` advances to 0.8.1 now that the package is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#424)
- Package metadata: `PackageTags` now describe the current operators, and `Authors` / `Copyright` / `RepositoryType` come from `Directory.Build.props` (the copyright year is no longer hard-coded). Test projects drop unused package references and use `xunit.runner.visualstudio` 3.0.1 on net8.0+. (#429)
- One guard spelling and one error-policy implementation: `ThrottleTransformer<T>` and the `IEtlPipeline<T>` operators use the polyfilled `ArgumentNullException.ThrowIfNull` / `ArgumentOutOfRangeException.ThrowIfLessThan` (a negative `minInterval` now reports the runtime's standard "must be greater than or equal to" message, with the same `ParamName` and `ActualValue` as before), and the eight `DelegateTransformerOptions` transformers share an internal `ItemErrorCounter` instead of eight copies of the policy-and-counter code. No public API change. (#429)

## [0.8.1] - 2026-10-17

### Fixed

- `SelectManyTransformer` now surfaces the same exception as LINQ's `SelectMany` when an item fails and disposing its inner sequence also throws: with the default error policy the disposal exception replaces the original one, as with a `foreach` loop. Previously the original exception was kept and the disposal error dropped. A disposal error is still ignored for an item the policy chose to `Skip`. (#420)

### Internal

- `PackageValidationBaselineVersion` advances to 0.8.0 now that the package is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#345)
- Document why `SelectManyTransformer` ignores a disposal error on an item that the error policy skipped. (#347)
- Clear the InspectCode `AssignNullToNotNullAttribute` findings on the enumerator read in `SelectManyTransformer` with two line-scoped suppressions, the reason recorded above the method. No behavior change: the synchronous-selector path reads the inner enumerator's `Current` inside the error-policy guard, exactly as the asynchronous path does (this replaces the interim approaches of #411 and #417). (#420)
- The compiled assemblies and symbols are now byte-identical whether the package is built on Linux or Windows: SDK-generated sources are normalized to LF and the .NET Framework targets compile against the `Microsoft.NETFramework.ReferenceAssemblies` package on every OS. No change to the package's dependencies. (#418)
- LINQ-parity test suites: with the default options, `SelectMany`, `Select`, `Where`, `SkipWhile`, `TakeWhile`, `Distinct`, `DistinctBy` and `Cast` are checked against their LINQ counterparts for items, exceptions, delegate calls, source pulls and disposal. (#420, #421)

## [0.8.0] - 2026-09-26

### Added

- `SelectTransformer` and `SelectManyTransformer` accept an optional `DelegateTransformerOptions` carrying an `ErrorPolicy`, so an exception thrown for a single item can skip that item and continue instead of ending the run, with the dropped count reported through `IReportsItemErrors.CurrentErrorItemCount`. Constructed without the record, behaviour is unchanged and the exception still propagates. (#323)
- `CastTransformer` accepts the same optional `DelegateTransformerOptions`, so an item that does not convert can be dropped and counted rather than ending the run. This differs from `OfTypeTransformer`, which drops mismatches silently: the policy form records each failure in `CurrentErrorItemCount` and hands it to the policy, which can log it or route it to a dead-letter collection. (#325)
- `WhereTransformer` and `DistinctByTransformer` accept the same optional `DelegateTransformerOptions` as the projecting transformers, so a predicate, key selector or comparer that throws for one item can skip that item instead of ending the run. An item merely filtered out, or dropped as a duplicate, is not counted as an error. (#324)
- `SkipWhileTransformer`, `TakeWhileTransformer` and `DistinctTransformer` accept the same optional `DelegateTransformerOptions` as the other delegate-invoking transformers. These three were missing from the original scope of the feature despite invoking a caller-supplied predicate or comparer per item. (#327)
- The library is declared trim- and native-AOT-compatible (`IsTrimmable` / `IsAotCompatible`) on its modern targets, so consumers publishing with trimming or native AOT get no warnings from this package. (#320)

### Documentation

- `ProgressReportingTransformer` now documents that a throwing callback ends the run without delivering the failing item, why it does not take an `ErrorPolicy`, and how to keep a run alive by handling failures inside the callback. (#340)

### Internal

- `PackageValidationBaselineVersion` advances to 0.7.0 now that the package is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#313)
- The `CheckNamespace` suppression on the `CallerArgumentExpressionAttribute` polyfill moves onto its own line, with the justification above it, which is the form ReSharper documents for `disable once`. (#315)

## [0.7.0] - 2026-09-22

### Added

- Built against `Wolfgang.Etl.Abstractions` 0.25.0 (and TestKit / TestKit.Xunit 0.25.0): the base-stage `ReportingInterval` / `MaximumItemCount` / `SkipItemCount` setters are deprecated fleet-wide in favour of the options record, and `IncrementCurrentItemCount(int)` / `IncrementCurrentSkippedItemCount(int)` are available to derived stages. No change to this package's own API. (#277)

### Fixed

- `AssemblyVersion` now moves with the minor as ADR-0011 requires (this release binds as `0.7.0.0`); v0.5.0 and v0.6.0 shipped with a stale `0.4.0.0` identity. It is derived from `<Version>` from now on so it cannot fall behind again.

### Internal

- Built against Wolfgang.Etl.Abstractions / ErrorPolicies / TestKit / TestKit.Xunit 0.26.0 (trim- and native-AOT-compatible on net8.0+; no API change from 0.25.0), so the package now requires Abstractions 0.26.0 or later. (#300)
- Code-scanning clean-up: the `CallerArgumentExpressionAttribute` polyfill carries a documented `ReSharper disable once CheckNamespace` (it must live in `System.Runtime.CompilerServices`). No behaviour change. (#280)
- Mutation-test hardening: redundant argument guards in the pipeline operators and `Then` removed, `Take` with a count of zero never touches the source, and new tests pin the throttle clock arithmetic, per-item cancellation and the chain's eager null check. (#290)

## [0.6.0] - 2026-09-16

### Changed

- Wolfgang.Etl.Abstractions (and the examples' TestKit) 0.23.4 → 0.24.0. No source change: this package has no
  extractor or loader stage, so ADR-0009's options records do not apply here.

## [0.5.2] - 2026-09-15

### Changed

- Argument guards across the operators now throw the same exception on every target framework.
  Before, targets older than .NET 8.0 threw `ArgumentOutOfRangeException` (`ChunkTransformer` size,
  `BufferedTransformer` capacity) with a bespoke message and no `ActualValue`; now every target
  reports `ParamName`, `ActualValue` and the runtime's message format. Internally the 40
  `#if NET6_0_OR_GREATER` / `#if NET8_0_OR_GREATER` guard blocks are gone: `ThrowIfNull` and
  `ThrowIfLessThan` are polyfilled as C# 14 static extension members on the targets that lack them
  (the same three internal files as ETL-Abstractions #463). No public API change. (#244)
- `Wolfgang.Etl.Abstractions` dependency 0.23.2 → 0.23.4 (#241).

## [0.5.1] - 2026-08-17

### Changed

- Bumped **`Wolfgang.Etl.Abstractions` 0.23.1 → 0.23.2** (patch — see the Abstractions
  release notes for the specific change). Test-only `Wolfgang.Etl.TestKit` reference
  in the two `examples/` projects bumped to match. No consumer-visible change to this
  repo's public API surface.

### Fixed

- **Pre-cancelled `CancellationToken` no longer drains one item from the source**
  ([#209](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/209)):
  `BufferedTransformer<T>`, `PassThroughTransformer<T>`, and `ThrottleTransformer<T>`
  now observe cancellation before entering their `await foreach` on the source.
  Previously, `.WithCancellation(alreadyCancelledToken)` would pull one element
  before the token was checked — silently lost between the source and the consumer
  on a non-replayable source (network stream, DB cursor, queue). For
  `BufferedTransformer<T>` the check is added both at the outer `BufferAsync`
  iterator (before the linked CTS / channel is allocated) and inside `PumpAsync`
  (before the `await foreach` begins).

### Security

- **Code-scanning noise floor** ([#208](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/208)):
  gated the `Microsoft.CodeAnalysis.PublicApiAnalyzers` PackageReference on
  `Exists('PublicAPI.Shipped.txt')` in `Directory.Build.props` so it no longer loads in
  test / benchmark / sample / profiling projects. Eliminated ~664 recurring
  RS0016/RS0037 alerts from InspectCode against non-src projects that don't declare a
  public API surface. No consumer-visible change.

### Build / Test infrastructure

- `examples/*` projects marked `<IsPackable>false</IsPackable>` — solution-scope
  `dotnet pack` no longer emits stray `BasicChain.nupkg` / `LinqOps.nupkg` /
  `BufferedPipeline.nupkg` alongside the real
  `Wolfgang.Etl.Transformers.<Version>.nupkg`
  ([#216](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/216)).
- `coverlet.collector` added to `Tests.DocExamples` / `Tests.Allocation` /
  `Tests.Concurrency` / `Tests.Fuzz` / `Tests.Snapshots`; the `Coverage Report`
  workflow no longer errors with *"Unable to find a datacollector with friendly
  name 'XPlat Code Coverage'"*
  ([#217](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/217)).
- Coverlet configured with `<IncludeTestAssembly>true</IncludeTestAssembly>`;
  Tests.Unit test-code line coverage brought to 100.00% and the specialty suites
  raised to 97.87–100%
  ([#218](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/218)).

## [0.5.0] - 2026-08-13

### Changed

- Adopted **ETL core 0.22.0** — `Wolfgang.Etl.Abstractions` 0.20.0 -> 0.22.0, along with the
  test-only `Wolfgang.Etl.TestKit` / `Wolfgang.Etl.TestKit.Xunit` references. 0.22.0 is the release in
  which the TestKit packages were folded into the ETL-Abstractions repository and now build and ship
  from there. The public API of all four core packages is unchanged.
- Inherited from Abstractions 0.22.0: the `await foreach` sites in `ExtractorBase` and
  `TransformerBase` now use `ConfigureAwait(false)`, removing a sync-over-async deadlock risk for
  consumers on the `net462` and `netstandard2.0` targets that drive the pipeline from a
  synchronization context. No behavioural change on the modern targets.

## [0.4.0] - 2026-08-09

### Added

- Observability pipeline operator `Tap` on `IEtlPipeline<T>` (sync `Action<T>` and async
  `Func<T, ValueTask>`): runs a side effect per item and passes the item through unchanged,
  layered over `Through` (no core changes, no new dependencies). First of the observability
  operator set. ([#174](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/174))
- Observability pipeline operator `Log` on `IEtlPipeline<T>`: `Log(format, sink)` writes one
  formatted message per item (via a delegate sink — no `Microsoft.Extensions.Logging`
  dependency) and passes items through unchanged. A thin wrapper over `Tap`. ([#174](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/174))
- Observability pipeline operator `Throttle` on `IEtlPipeline<T>` + `ThrottleTransformer<T>`:
  paces successive items at least a minimum `TimeSpan` apart (adaptive — a slow consumer isn't
  delayed further; first item not delayed; honours the cancellation token) for rate-limiting a
  downstream sink. ([#174](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/174))
- Property-based fuzzing: a CsCheck suite asserts each transformer is equivalent to its
  `System.Linq` counterpart on randomised input, plus a scheduled `fuzz.yaml` (high iteration
  count, uploads results and auto-files an issue on failure). ([#76](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/76))

- Shadow testing: `samples/ShadowWorkloads` models realistic production traffic (variable
  page sizes, concurrent enumeration, mixed sync/async sources, bursty windows) across the
  public transformers, and a nightly `Shadow Testing` workflow replays them against a
  committed golden baseline, opening a tracking issue and failing on regression beyond
  threshold. Documented in `docs/shadow-testing.md`. ([#77](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/77))

- Security-grade SAST beyond CodeQL: a `semgrep.yaml` workflow runs Semgrep OSS
  (p/csharp, p/security-audit, p/secrets), diff-aware with SARIF upload to code scanning, plus
  `docs/sast.md`. ([#78](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/78))

- ABI-compatibility gate: `EnablePackageValidation` with a pinned
  `PackageValidationBaselineVersion` fails the build on a breaking public-API change versus
  the last published release. ([#83](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/83))

- Concurrency / race-condition testing: a `Tests.Concurrency` project defines interleaving
  scenarios (concurrent enumeration of one transformer, BufferedTransformer producer/consumer,
  cancellation mid-enumeration) run both as an xunit stress gate and as Microsoft Coyote
  systematic-exploration entry points. A weekly `Concurrency (Coyote)` workflow runs the
  stress gate (blocking) and Coyote exploration (non-blocking, traces uploaded). Documented
  in `docs/concurrency-testing.md`. ([#84](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/84))

- Supply-chain hardening: releases now emit a Sigstore-backed SLSA build-provenance
  attestation (`actions/attest-build-provenance`, verifiable via `gh attestation
  verify`) and support secret-gated NuGet author-signing (inert until a code-signing
  certificate is configured; NuGet.org repository signing applies regardless). SECURITY.md
  documents the full consumer verification chain (signature → provenance → SBOM →
  reproducible build). ([#85](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/85))

- Cross-platform/multi-arch differential: a `Cross-Platform Differential` workflow runs
  the test suite on linux-x64, linux-arm64, macos-arm64, and windows-x64, normalizes the
  `.trx` outcomes (`scripts/normalize-test-results.py`), and fails on any divergence
  between platforms — adding ARM64 coverage and catching bugs a per-OS pass/fail gate
  misses. Platform-specific tests opt out via `[Trait("Category","PlatformSpecific")]`.
  Documented in `docs/cross-platform-differential.md`. ([#86](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/86))

- Snapshot / approval testing: a `Tests.Snapshots` project uses Verify to lock stable
  transformer outputs against committed snapshots, plus `docs/snapshot-testing.md`. ([#87](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/87))

- Sustained-load GC/allocation profiling: a scheduled `GC Profiling` workflow drives a
  new `Wolfgang.Etl.Transformers.Profiling` harness under ~10 min of continuous pipeline
  load, captures cross-platform EventPipe data (`dotnet-counters` CSV + `dotnet-gcdump`
  heap snapshot + `dotnet-trace` GC trace), and gates gen2/LOH/allocation-rate against a
  committed baseline via `scripts/gc-profile-report.py`. Documented in `docs/gc-profiling.md`. ([#89](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/89))

- Native-AOT / trim smoke: an `AotConsumer` roots every public call site and an `aot.yaml`
  workflow publishes it with `PublishAot` / `PublishTrimmed` / `IlcTreatWarningsAsErrors`,
  failing on any IL trim/AOT warning. ([#90](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/90))

- Globalization / culture-invariance test matrix: `GlobalizationInvarianceTests` runs the
  suite under en-US, tr-TR, de-DE, zh-CN, ar-SA and ja-JP to catch culture-sensitive
  behaviour (numeric/date formatting, ordinal vs culture-aware comparison), plus
  `docs/globalization.md`. ([#92](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/92))

- Reproducible-build verification: a `Reproducible Build` workflow packs the
  project on Ubuntu and Windows and compares output hashes — same-OS/SDK
  determinism is the guarantee; cross-OS divergence is reported as an advisory
  warning (not a failure) pending a tracked follow-up. Plus `REPRODUCIBLE-BUILD.md`
  documenting the guarantee and how a third party can verify a published package
  against source on the same OS. ([#93](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/93))

- Allocation-budget enforcement: a net10.0 `Tests.Allocation` project asserts the
  library's one intentional zero-allocation hot path
  (`PassThroughTransformer<T>.TransformAsync(IAsyncEnumerable<T>)` returns the
  source by reference, 0 bytes) via `GC.GetAllocatedBytesForCurrentThread`, plus
  `docs/allocation-budget.md` documenting the covered call sites and why streaming
  transformers are deliberately out of scope. ([#94](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/94))

- Per-PR benchmark regression gate: a `PR Benchmarks` workflow runs BenchmarkDotNet
  on the PR head and its base commit, posts a sticky delta-table comment, and fails
  the PR when a benchmark is >20% slower or allocates >50% more (overridable with the
  `perf-impact-acknowledged` label). Backed by `scripts/compare-benchmarks.py` and
  documented in `docs/pr-benchmarks.md`. ([#101](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/101))

- Consumer-side reproducible-build verification: `REPRODUCIBLE-BUILD.md` now documents
  how a third party regenerates and diffs the per-release
  `reproducible-build-manifest.json` (produced by `scripts/generate-repro-manifest.py`),
  files a discrepancy, and publishes an independent verification attestation; a "Verify
  the build" section links it from the README. ([#102](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/102))

## [0.3.0] - 2026-08-06

### Added

- LINQ-flavored pipeline operator extensions on `IEtlPipeline<T>`
  (`EtlPipelineOperatorExtensions`): `Where`, `Select`, `SelectMany` (sync +
  async), `Distinct`, `DistinctBy`, `Take`, `Skip`, `TakeWhile`, `SkipWhile`,
  `Chunk`, `Buffered`, `Cast`, `OfType`. Each is a thin wrapper over the
  matching transformer via the pipeline core's `Through(...)`, lighting up the
  `EtlPipeline.Create().From(...).Where(...).Select(...).To(...).RunAsync()`
  fluent chain once this package is referenced. ([#150](https://github.com/Chris-Wolfgang/ETL-Transformers/issues/150))

### Changed

- Bumped `Wolfgang.Etl.Abstractions` from 0.15.0 to 0.20.0 (ships the
  `EtlPipeline` core the operators build on, plus item-error handling,
  middleware, and time-source abstractions).

## [0.2.1] - 2026-07-06

### Changed

- Dependabot bump: dotnet-dependencies group (7 packages).

## [0.2.0] - 2026-06-26

### Changed

- **Breaking:** `ChunkTransformer<T>` now produces `IReadOnlyList<T>` instead of `T[]` (`ITransformAsync<T, IReadOnlyList<T>>`). Callers that relied on the array contract (indexing a `T[]` variable, passing chunks where an array is required) must adjust to the read-only list.
- Bumped `Wolfgang.Etl.Abstractions` to 0.14.1 and `Microsoft.Bcl.AsyncInterfaces` to 10.0.9.

### Added

- `ChunkTransformer<T>` gains a constructor overload accepting an optional `IProgress<int>?` sink that reports the cumulative item count as chunks are produced.

## [0.1.1] - 2026-06-20

### Changed

- Corrected README Target Frameworks table (removed net4.7/net4.7.1, added .NET Standard 2.0)
- Fixed README and CHANGELOG `Then(...)` overload count: two overloads, not four
- Replaced README Quick Start inline-extension example with a self-contained example using only this package
- Updated CHANGELOG v0.1.0 entry: release date, test count (257 unit + 11 integration), Keep-a-Changelog footer link

### Added

- Integration test project (`Wolfgang.Etl.Transformers.Tests.Integration`) with 11 pipeline composition tests
- Shared `TestHelpers` class in the unit test project (eliminates duplicate `ToAsync`/`CollectAsync` helpers)
- Documentation version picker (`docfx_project/public/version-picker.js` + `versions.json`)
- Canonical `benchmarks.yaml` GitHub Actions workflow (interactive BenchmarkDotNet line chart on gh-pages)

### Fixed

- `ETL-Transformers.slnx`: removed references to 6 files that were never created after template setup

## [0.1.0] - 2026-06-20

### Added

- **LINQ-style transformers**: `WhereTransformer<T>`, `SelectTransformer<TSource, TDestination>`,
  `SelectManyTransformer<TSource, TDestination>`, `OfTypeTransformer<TSource, TDestination>`,
  `CastTransformer<TSource, TDestination>`, `DistinctTransformer<T>`,
  `DistinctByTransformer<TSource, TKey>`, `TakeTransformer<T>`, `TakeWhileTransformer<T>`,
  `SkipTransformer<T>`, `SkipWhileTransformer<T>`, `ChunkTransformer<T>`
- **Pipeline infrastructure**: `PassThroughTransformer<T>` (identity / tap point),
  `BufferedTransformer<T>` (producer–consumer decoupling via `System.Threading.Channels`),
  `ProgressReportingTransformer<T>` (per-item callback without altering the stream)
- **Composition**: `ChainTransformer<TSource, TIntermediate, TDestination>`,
  `ChainTransformerWithCancellation<TSource, TIntermediate, TDestination>`,
  `TransformerExtensions.Then(...)` (2 overloads), `TransformerExtensions.Buffered(...)`
- Multi-TFM targeting: .NET Framework 4.6.2–4.8.1, .NET Standard 2.0, .NET 5.0–10.0
- 257 unit tests + 11 integration tests with 100% line and method coverage
- BenchmarkDotNet project for baseline performance measurement
- Full DocFX API documentation site

[Unreleased]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.10.1...HEAD
[0.10.1]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.10.0...v0.10.1
[0.10.0]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.8.1...v0.9.0
[0.8.1]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.8.0...v0.8.1
[0.8.0]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.5.2...v0.6.0
[0.5.2]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.5.1...v0.5.2
[0.5.1]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/Chris-Wolfgang/ETL-Transformers/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/Chris-Wolfgang/ETL-Transformers/releases/tag/v0.1.0
