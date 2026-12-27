window.BENCHMARK_DATA = {
  "lastUpdate": 1798352479874,
  "repoUrl": "https://github.com/Chris-Wolfgang/ETL-Transformers",
  "entries": {
    "Mutation score": [
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1fcc92bc573218440c4f43f5b73d3570bb661c41",
          "message": "chore(pack): advance PackageValidation baseline to 0.8.0 (#345)\n\nv0.8.0 is published and indexed on the NuGet flatcontainer CDN, so the\nnext release validates its API surface against what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-26T20:30:16Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/1fcc92bc573218440c4f43f5b73d3570bb661c41"
        },
        "date": 1790490885150,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 92.06,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1fcc92bc573218440c4f43f5b73d3570bb661c41",
          "message": "chore(pack): advance PackageValidation baseline to 0.8.0 (#345)\n\nv0.8.0 is published and indexed on the NuGet flatcontainer CDN, so the\nnext release validates its API surface against what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-26T20:30:16Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/1fcc92bc573218440c4f43f5b73d3570bb661c41"
        },
        "date": 1791101934043,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 92.06,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c147338d9456bb263dcd1f03dc574654e7a468c0",
          "message": "build(deps): bump urllib3 from 2.7.0 to 2.8.0 in /.github/requirements (#368)\n\nBumps [urllib3](https://github.com/urllib3/urllib3) from 2.7.0 to 2.8.0.\n- [Release notes](https://github.com/urllib3/urllib3/releases)\n- [Changelog](https://github.com/urllib3/urllib3/blob/main/CHANGES.rst)\n- [Commits](https://github.com/urllib3/urllib3/compare/2.7.0...2.8.0)\n\n---\nupdated-dependencies:\n- dependency-name: urllib3\n  dependency-version: 2.8.0\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-11T00:58:09Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/c147338d9456bb263dcd1f03dc574654e7a468c0"
        },
        "date": 1791700514473,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 92.06,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c1a08beda8648fa546e1ded6e12595e9a59194d5",
          "message": "docs: say SkipItemCount/MaximumItemCount instead of \"Skip/Max\" in transformer remarks (#425)\n\n\"No Skip/Max\" read as if the error policy's ItemErrorAction.Skip were\nunsupported. Name the item-count properties, and on the six error-policy\ntransformers note that the limits are unrelated to ItemErrorAction.Skip.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T22:41:08Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/c1a08beda8648fa546e1ded6e12595e9a59194d5"
        },
        "date": 1792305287378,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 92.59,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6a6e646ee08d1fa695b576d54411c0ea2fe0382c",
          "message": "ci(pr): coverage step names carry no percentage (#468)\n\nThe coverage steps are now just 'Enforce coverage thresholds' and the\nStage 1 summary line says 'coverage gate'; the values live only in the\nenv block (CODECOV_MINIMUM / CODECOV_TEST_MINIMUM), so changing a\nthreshold never means renaming a step. Step names are not required-check\ncontexts (job names are), so the ruleset is unaffected.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T02:22:55Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/6a6e646ee08d1fa695b576d54411c0ea2fe0382c"
        },
        "date": 1794142970336,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 91.86,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8136ee0082b61b6eb8dd329d470040b32e4fca8d",
          "message": "Bump the dotnet-dependencies group with 4 updates (#758)\n\nBumps dotnet-reportgenerator-globaltool from 5.5.12 to 5.6.0\nBumps dotnet-stryker from 5.0.0 to 5.1.0\nBumps Meziantou.Analyzer from 3.0.322 to 3.0.328\nBumps SonarAnalyzer.CSharp from 10.35.0.4138 to 10.36.0.15337\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-stryker\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.328\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.36.0.15337\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T21:48:24Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/8136ee0082b61b6eb8dd329d470040b32e4fca8d"
        },
        "date": 1794750396770,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Transformers.Tests.Unit)",
            "value": 86.4,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b051133512301b7e8c208bd8d2f40ecc64a87497",
          "message": "build: record the runner image in the reproducible-build manifest (#470) (#802)\n\n#470 asks the release manifest to record the SDK version, runner image and commit;\n#792 left the runner image out. generate-repro-manifest.py now writes runnerImage,\ndefaulting to the hosted runner's $ImageOS/$ImageVersion (override: --runner-image).\nThe verifier doc lists the field and no longer says global.json pins 10.0 (#795 moved\nit to 11.0.100).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T17:56:25Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/b051133512301b7e8c208bd8d2f40ecc64a87497"
        },
        "date": 1795357303941,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Transformers.Tests.Unit)",
            "value": 82.83,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "952933f4af8c885dd8122a1222c0d0f5b3ebd557",
          "message": "build(examples): import the root Directory.Build.props (#816) (#827)\n\n* build(examples): import the root Directory.Build.props (#816)\n\nexamples/Directory.Build.props stopped MSBuild's walk up, so the three example\nprojects got no third-party analyzers, no TreatWarningsAsErrors, no\nEnforceCodeStyleInBuild and no BannedSymbols.txt, and the example-specific\nNoWarn list and .editorconfig section were dead configuration. Import the\nroot props first and keep the example settings on top.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* build(examples): declare the example records in a namespace (MA0047) (#816)\n\nWith the root props imported, InspectCode reports MA0047 (declare types in\nnamespaces) on the Order and Bucket records in two examples (alerts 1276,\n1277 on #827). A file with top-level statements cannot use a file-scoped\nnamespace, so each record sits in a block namespace named for its example.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T19:16:35Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/952933f4af8c885dd8122a1222c0d0f5b3ebd557"
        },
        "date": 1795933320466,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Transformers.Tests.Unit)",
            "value": 84.52,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "53b420973bfb757325a412b95300fecc7315f110",
          "message": "build(deps): bump the net8.0+ xunit.runner.visualstudio refs to 4.0.2 (#838)\n\nDependabot never offers this bump: it checks the runner against every\nframework in a project, and the .NET Framework slots block 3.x/4.x.\nOlder-slot pins ([2.4.5]/[2.8.2]) are unchanged.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T16:13:43Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/53b420973bfb757325a412b95300fecc7315f110"
        },
        "date": 1796538181192,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Transformers.Tests.Unit)",
            "value": 84.52,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "be97cbeabf01829062daec28410b7cb1fc045a1e",
          "message": "chore(deps): bump ReSharper CLT 2026.3.1, ReportGenerator 5.6.3, docfx 2.82.0 (config-only, from #848) (#851)\n\n.config/dotnet-tools.json is guarded here, so it goes in its own PR ahead of #848.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T15:17:08Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/be97cbeabf01829062daec28410b7cb1fc045a1e"
        },
        "date": 1797143040489,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Transformers.Tests.Unit)",
            "value": 84.52,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7d516e1fcfb2452fb9b04ec7edb72b10bf7cd58c",
          "message": "chore(pack): advance PackageValidation baseline to 0.10.1 (#928)\n\nv0.10.1 is published and the NuGet flatcontainer index lists it, so the\nnext release validates its API surface against what actually shipped.\nPublicAPI.Unshipped.txt is empty, so there is nothing to fold. Local\nRelease pack with the new baseline succeeded.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T20:55:19Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/7d516e1fcfb2452fb9b04ec7edb72b10bf7cd58c"
        },
        "date": 1797747504099,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Transformers.Tests.Unit)",
            "value": 90.27,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "299fb223fdff2a0ec74f4cf0668b02cb104d30a1",
          "message": "Bump the dotnet-dependencies group with 5 updates (#978)\n\nBumps dotnet-symbol from 10.0.750501 to 11.0.756701\nBumps jetbrains.resharper.globaltools from 2026.3.1 to 2026.3.2\nBumps Meziantou.Analyzer from 3.0.357 to 3.0.359\nBumps Wolfgang.Etl.Abstractions from 0.29.0 to 0.30.0\nBumps Wolfgang.Etl.TestKit from 0.29.0 to 0.30.0\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-symbol\n  dependency-version: 11.0.756701\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.359\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.Abstractions\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-24T02:21:16Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/299fb223fdff2a0ec74f4cf0668b02cb104d30a1"
        },
        "date": 1798352470884,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.Etl.Transformers.Tests.Unit)",
            "value": 90.27,
            "unit": "%"
          }
        ]
      }
    ]
  }
}