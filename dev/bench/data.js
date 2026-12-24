window.BENCHMARK_DATA = {
  "lastUpdate": 1798079928937,
  "repoUrl": "https://github.com/Chris-Wolfgang/ETL-Transformers",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20f9dfb67b5216e8120bd189be82c70dcec2bc08",
          "message": "Merge pull request #122 from Chris-Wolfgang/protected/benchmarks-canonical\n\nchore: adopt canonical benchmarks.yaml workflow",
          "timestamp": "2026-06-20T20:29:03-04:00",
          "tree_id": "27e2308ddca5afe7617116eea556eb5bd4dcb558",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/20f9dfb67b5216e8120bd189be82c70dcec2bc08"
        },
        "date": 1782002001583,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10149206.244791666,
            "unit": "ns",
            "range": "± 5651.901169273028"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5176340.131510417,
            "unit": "ns",
            "range": "± 6592.4246403128445"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10105998.109375,
            "unit": "ns",
            "range": "± 1840.0085863659415"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5169452.989583333,
            "unit": "ns",
            "range": "± 1906.6720486029226"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10126954.802083334,
            "unit": "ns",
            "range": "± 8492.113408950214"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5169924.747395833,
            "unit": "ns",
            "range": "± 1435.7894386553114"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10120951.125,
            "unit": "ns",
            "range": "± 1056.4476438837744"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5173818.444010417,
            "unit": "ns",
            "range": "± 7946.507635463784"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10130469.609375,
            "unit": "ns",
            "range": "± 350.3607212713286"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5159215.6171875,
            "unit": "ns",
            "range": "± 1943.717640091867"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10122764.953125,
            "unit": "ns",
            "range": "± 1093.9091617453391"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5186023.044270833,
            "unit": "ns",
            "range": "± 42272.06283392581"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18788.834243774414,
            "unit": "ns",
            "range": "± 56.61326503423595"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 19832.082407633465,
            "unit": "ns",
            "range": "± 63.09244221732247"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25063.928176879883,
            "unit": "ns",
            "range": "± 72.25816113653467"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 28077.52165730794,
            "unit": "ns",
            "range": "± 63.81759016261734"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 34772.64653523763,
            "unit": "ns",
            "range": "± 231.9625769657525"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 38001.69812011719,
            "unit": "ns",
            "range": "± 168.17261402126488"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1781085.41796875,
            "unit": "ns",
            "range": "± 14689.021869436554"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1964157.9837239583,
            "unit": "ns",
            "range": "± 605.8855822267134"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2490856.4674479165,
            "unit": "ns",
            "range": "± 7472.827436407368"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2802767.3971354165,
            "unit": "ns",
            "range": "± 1758.1215238842149"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3247508.7721354165,
            "unit": "ns",
            "range": "± 16730.857994569684"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 3616013.4778645835,
            "unit": "ns",
            "range": "± 6233.515789171199"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18413110.614583332,
            "unit": "ns",
            "range": "± 87657.01813891564"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 19247743.572916668,
            "unit": "ns",
            "range": "± 37373.90796274257"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26572682.96875,
            "unit": "ns",
            "range": "± 46244.68981664062"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26293650.59375,
            "unit": "ns",
            "range": "± 18593.825629914467"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34769409.13333333,
            "unit": "ns",
            "range": "± 47575.75634562011"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34495836.88888889,
            "unit": "ns",
            "range": "± 164225.26807367"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "b5f5e4b39ac50ba25ddbd524838ba22e455e1e4d",
          "message": "docs: fix code-review findings (CHANGELOG date, TFM table, Then overloads, slnx cleanup), Closes #38\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-20T21:58:30-04:00",
          "tree_id": "fc290f7ee731470dece59998c4808890dcf6195e",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/b5f5e4b39ac50ba25ddbd524838ba22e455e1e4d"
        },
        "date": 1782007371339,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10114524.380208334,
            "unit": "ns",
            "range": "± 461.0505842037959"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5157890.065104167,
            "unit": "ns",
            "range": "± 973.2994165686148"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10115749.018229166,
            "unit": "ns",
            "range": "± 2161.5897010028916"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5162029.990885417,
            "unit": "ns",
            "range": "± 5953.611772895032"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10117178.770833334,
            "unit": "ns",
            "range": "± 4244.802453037803"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5160375.342447917,
            "unit": "ns",
            "range": "± 7745.568008591503"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10128359.458333334,
            "unit": "ns",
            "range": "± 695.6076017614063"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5168326.203125,
            "unit": "ns",
            "range": "± 2421.8378780043113"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10117772.7421875,
            "unit": "ns",
            "range": "± 3197.0231535272706"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5158436.169270833,
            "unit": "ns",
            "range": "± 4389.95705946745"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10118194.244791666,
            "unit": "ns",
            "range": "± 1428.9954378034315"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5165702.427083333,
            "unit": "ns",
            "range": "± 850.4282759785341"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18840.404810587566,
            "unit": "ns",
            "range": "± 57.01713424900233"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 19164.552693684895,
            "unit": "ns",
            "range": "± 46.55991012102245"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25100.37939961751,
            "unit": "ns",
            "range": "± 58.83389059280607"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 28110.51368713379,
            "unit": "ns",
            "range": "± 87.32549551181557"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 34852.095642089844,
            "unit": "ns",
            "range": "± 117.95920215897344"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 37836.61665852865,
            "unit": "ns",
            "range": "± 117.9084484241473"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1729309.8958333333,
            "unit": "ns",
            "range": "± 473.32859227174595"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1945505.62890625,
            "unit": "ns",
            "range": "± 972.4189839701761"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2484867.9615885415,
            "unit": "ns",
            "range": "± 1625.401324777465"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2776592.0182291665,
            "unit": "ns",
            "range": "± 1448.0890238268978"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3227592.6927083335,
            "unit": "ns",
            "range": "± 3775.1165213003337"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 3602326.2799479165,
            "unit": "ns",
            "range": "± 2239.727275926281"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18456773.833333332,
            "unit": "ns",
            "range": "± 26772.394493368138"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 19174258.96875,
            "unit": "ns",
            "range": "± 12158.939411169553"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26765776.645833332,
            "unit": "ns",
            "range": "± 8963.665152663587"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 28277123.40625,
            "unit": "ns",
            "range": "± 499099.49640699674"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34548026.844444446,
            "unit": "ns",
            "range": "± 34115.7655765929"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34342964.86666667,
            "unit": "ns",
            "range": "± 104088.73932674411"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "894abb8fa13cd57103f4521913b6ce16f88bcbf2",
          "message": "chore: bump version to 0.1.1, update CHANGELOG\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-20T22:15:00-04:00",
          "tree_id": "ff8974b7a99c63833cc7042655066720000a55d8",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/894abb8fa13cd57103f4521913b6ce16f88bcbf2"
        },
        "date": 1782008361058,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10128620.828125,
            "unit": "ns",
            "range": "± 4494.414122056079"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5165070.46484375,
            "unit": "ns",
            "range": "± 6292.131010060591"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10124152.46875,
            "unit": "ns",
            "range": "± 1156.493453782847"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5173102.768229167,
            "unit": "ns",
            "range": "± 2102.360433806741"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10122358.40625,
            "unit": "ns",
            "range": "± 353.0344850807779"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5186404.252604167,
            "unit": "ns",
            "range": "± 20845.03391226815"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10118288.583333334,
            "unit": "ns",
            "range": "± 1187.5243703639658"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5176984.143229167,
            "unit": "ns",
            "range": "± 16201.2962614731"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10124573.838541666,
            "unit": "ns",
            "range": "± 3675.43384839917"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5166243.6015625,
            "unit": "ns",
            "range": "± 1109.9720461238064"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10125850.291666666,
            "unit": "ns",
            "range": "± 3981.784901282512"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5169752.283854167,
            "unit": "ns",
            "range": "± 10041.638770266796"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 17362.93537394206,
            "unit": "ns",
            "range": "± 71.50565669099181"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 19967.099411010742,
            "unit": "ns",
            "range": "± 284.81211395160466"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25134.104258219402,
            "unit": "ns",
            "range": "± 51.61007189356248"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 26196.78970336914,
            "unit": "ns",
            "range": "± 52.181448717466196"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 34526.13483683268,
            "unit": "ns",
            "range": "± 133.71841036693058"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 36370.42528279623,
            "unit": "ns",
            "range": "± 148.39428202707413"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1860447.1201171875,
            "unit": "ns",
            "range": "± 9473.53179848347"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1936129.3528645833,
            "unit": "ns",
            "range": "± 1347.2812422509196"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2673262.5416666665,
            "unit": "ns",
            "range": "± 928.4651144195193"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2788619.87109375,
            "unit": "ns",
            "range": "± 6374.239910226217"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3222223.109375,
            "unit": "ns",
            "range": "± 2960.7914940012774"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 3604227.21875,
            "unit": "ns",
            "range": "± 5490.188696666359"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18493116.84375,
            "unit": "ns",
            "range": "± 15500.580771755578"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 19487680.427083332,
            "unit": "ns",
            "range": "± 41040.97624048202"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26973631.59375,
            "unit": "ns",
            "range": "± 265526.60220117855"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26268687.09375,
            "unit": "ns",
            "range": "± 11535.205353307272"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34972617.288888894,
            "unit": "ns",
            "range": "± 528972.1091385602"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34459611.35555556,
            "unit": "ns",
            "range": "± 107299.26959565854"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "aadcb5213a155f2383aa83457fcc306651008d51",
          "message": "feat!: ChunkTransformer yields IReadOnlyList<T> instead of T[]\n\nBREAKING CHANGE: ChunkTransformer<T> now implements\nITransformAsync<T, IReadOnlyList<T>> and TransformAsync returns\nIAsyncEnumerable<IReadOnlyList<T>> (was IAsyncEnumerable<T[]>).\n\nThis hides the array backing store behind a read-only contract so\nconsumers can no longer mutate emitted chunks. Downstream code that\nhard-coded the element type (e.g. SelectTransformer<T[], _>,\nTestLoader<T[]>, or chunk.Length) must switch to IReadOnlyList<T> /\n.Count. The integration test and LinqOps example are updated to show\nthe migration.\n\nNote: ITransformAsync's TDestination is covariant, so consumers that\nonly need IReadOnlyList<T> were already served by the old T[] return.\nThis change trades that concrete-array capability for an immutable\npublic surface.\n\nUpdated PublicAPI.Shipped.txt for the new return type.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-06-24T13:17:19-04:00",
          "tree_id": "a580d35f0080189c1f801c1853866409b9e6b2f1",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/aadcb5213a155f2383aa83457fcc306651008d51"
        },
        "date": 1782321702508,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10131929.442708334,
            "unit": "ns",
            "range": "± 4236.167010373722"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5137979.981770833,
            "unit": "ns",
            "range": "± 1655.2792357813883"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10080852.765625,
            "unit": "ns",
            "range": "± 228.19903924791592"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5135981.684895833,
            "unit": "ns",
            "range": "± 2621.920709248613"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10086507.427083334,
            "unit": "ns",
            "range": "± 1938.7475341204029"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5142404.346354167,
            "unit": "ns",
            "range": "± 4214.4897743240135"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10113551.065104166,
            "unit": "ns",
            "range": "± 60515.740644238875"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5179445.888020833,
            "unit": "ns",
            "range": "± 4760.534245986503"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10080259.65625,
            "unit": "ns",
            "range": "± 3859.2340430673444"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5152383.442708333,
            "unit": "ns",
            "range": "± 7220.010291303378"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10080787.864583334,
            "unit": "ns",
            "range": "± 1438.0827930652276"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5157053.5625,
            "unit": "ns",
            "range": "± 14611.891540151964"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18502.279083251953,
            "unit": "ns",
            "range": "± 62.62003335734767"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 20143.796717325848,
            "unit": "ns",
            "range": "± 38.76422473626104"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26227.358286539715,
            "unit": "ns",
            "range": "± 287.7738685129792"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 28186.79197184245,
            "unit": "ns",
            "range": "± 50.44695261537568"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36075.918477376305,
            "unit": "ns",
            "range": "± 291.018391122539"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 36436.21920776367,
            "unit": "ns",
            "range": "± 117.67865035737381"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1824440.603515625,
            "unit": "ns",
            "range": "± 7490.871460054566"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1967725.9453125,
            "unit": "ns",
            "range": "± 1055.672016498423"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2634088.9309895835,
            "unit": "ns",
            "range": "± 7637.779107129612"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2657465.8958333335,
            "unit": "ns",
            "range": "± 2744.444033889259"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3493266.3059895835,
            "unit": "ns",
            "range": "± 1299.261539247725"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 3651324.3658854165,
            "unit": "ns",
            "range": "± 5219.856648785816"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18552386.479166668,
            "unit": "ns",
            "range": "± 513485.0255328637"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 19708151.4375,
            "unit": "ns",
            "range": "± 95669.13906103007"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26130232.15625,
            "unit": "ns",
            "range": "± 35776.111770769196"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26331691.895833332,
            "unit": "ns",
            "range": "± 112688.66067597768"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 39238785.948717944,
            "unit": "ns",
            "range": "± 265006.32151684735"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36356045.61904762,
            "unit": "ns",
            "range": "± 528991.0050796294"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "9b8be85e044de753eed521125b438ed6c042e90e",
          "message": "feat: add optional IProgress<int> sink to ChunkTransformer\n\nAdds ChunkTransformer(int size, IProgress<int>? progress). When a sink is\nsupplied, the transformer reports the cumulative count of source items\nconsumed once per yielded chunk (including the partial final chunk). When\nno sink is supplied the hot path reports nothing, preserving the lean\ndefault.\n\nNote: the same per-chunk progress is already composable today via the\nexisting ProgressReportingTransformer<T[]> decorator and .Then(...). This\noverload is a built-in convenience for that pattern; it does not enable\nanything composition could not already do.\n\nAdds 5 unit tests (cumulative counts, partial final chunk, empty source,\nnull sink, size validation) and records the new ctor in\nPublicAPI.Unshipped.txt.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-06-24T14:19:02-04:00",
          "tree_id": "f45a28ea684b935bf884bf0ef55cca4c93017814",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/9b8be85e044de753eed521125b438ed6c042e90e"
        },
        "date": 1782325411047,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10068956.53125,
            "unit": "ns",
            "range": "± 2939.120261095093"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5166199.192708333,
            "unit": "ns",
            "range": "± 30200.288578897347"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10083268.40625,
            "unit": "ns",
            "range": "± 1459.8797883174802"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5142455.111979167,
            "unit": "ns",
            "range": "± 4997.33453517385"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10090637.411458334,
            "unit": "ns",
            "range": "± 10056.509028007864"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5148520.203125,
            "unit": "ns",
            "range": "± 603.8382649414656"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10082871.947916666,
            "unit": "ns",
            "range": "± 1191.5106794738058"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5139555.213541667,
            "unit": "ns",
            "range": "± 2177.302239332468"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10074353.270833334,
            "unit": "ns",
            "range": "± 5073.577093892362"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5155088.916666667,
            "unit": "ns",
            "range": "± 12799.668110350665"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10112223.919270834,
            "unit": "ns",
            "range": "± 53636.73374340319"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5152658.106770833,
            "unit": "ns",
            "range": "± 9015.659023421818"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18647.170013427734,
            "unit": "ns",
            "range": "± 43.176463551245796"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 19778.450424194336,
            "unit": "ns",
            "range": "± 52.1215015003805"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25904.43423461914,
            "unit": "ns",
            "range": "± 34.09837419986913"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 26885.938568115234,
            "unit": "ns",
            "range": "± 73.39603022938854"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36271.85356648763,
            "unit": "ns",
            "range": "± 162.04831754373612"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 40094.843434651695,
            "unit": "ns",
            "range": "± 90.34461695255963"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1706629.1399739583,
            "unit": "ns",
            "range": "± 34378.29900487991"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1997199.5364583333,
            "unit": "ns",
            "range": "± 2248.3220554126447"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2584775.046875,
            "unit": "ns",
            "range": "± 1616.0297027114868"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2678628.9622395835,
            "unit": "ns",
            "range": "± 859.5586301177033"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3502269.6197916665,
            "unit": "ns",
            "range": "± 32572.027241963144"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 3641265.1640625,
            "unit": "ns",
            "range": "± 55118.940633276165"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18368682.645833332,
            "unit": "ns",
            "range": "± 77205.85306928857"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 19429004.854166668,
            "unit": "ns",
            "range": "± 47433.88129833716"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 27432576.041666668,
            "unit": "ns",
            "range": "± 201240.99056730972"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 27798289.489583332,
            "unit": "ns",
            "range": "± 106248.57719958358"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36805164.69047619,
            "unit": "ns",
            "range": "± 320773.4981912297"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 37227059.666666664,
            "unit": "ns",
            "range": "± 126822.08308879255"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "2ecd3237e2d2c3d5f7d0be4733932203645dabca",
          "message": "build(deps): bump actions/checkout in the github-actions group\n\nBumps the github-actions group with 1 update: [actions/checkout](https://github.com/actions/checkout).\n\n\nUpdates `actions/checkout` from 6 to 7\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-24T21:19:01-04:00",
          "tree_id": "cc27607374f92e4a5c01e5d7d72bcbbe6d206993",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/2ecd3237e2d2c3d5f7d0be4733932203645dabca"
        },
        "date": 1782350612115,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10138742.958333334,
            "unit": "ns",
            "range": "± 3905.6178541730483"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5191732.627604167,
            "unit": "ns",
            "range": "± 58486.26560353997"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10088711.927083334,
            "unit": "ns",
            "range": "± 1274.061312347425"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5153206.65625,
            "unit": "ns",
            "range": "± 2521.2833963643825"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10078559.875,
            "unit": "ns",
            "range": "± 4836.905138474758"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5149503.885416667,
            "unit": "ns",
            "range": "± 2165.1703331783433"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10063746.197916666,
            "unit": "ns",
            "range": "± 2418.512310992281"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5141826.890625,
            "unit": "ns",
            "range": "± 2093.512508233793"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10132262.458333334,
            "unit": "ns",
            "range": "± 5361.01274441997"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5159848.80078125,
            "unit": "ns",
            "range": "± 7296.121497376533"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10079610.244791666,
            "unit": "ns",
            "range": "± 4081.062901421003"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5164490.80859375,
            "unit": "ns",
            "range": "± 13776.210018065674"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18251.460540771484,
            "unit": "ns",
            "range": "± 63.34598192540369"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 19661.94054667155,
            "unit": "ns",
            "range": "± 46.26334012471331"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25636.930231730144,
            "unit": "ns",
            "range": "± 51.639835208921006"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 28301.934326171875,
            "unit": "ns",
            "range": "± 111.27179717218236"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35666.40889485677,
            "unit": "ns",
            "range": "± 97.8850182946363"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 37195.25663248698,
            "unit": "ns",
            "range": "± 228.97820541397994"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1811288.73046875,
            "unit": "ns",
            "range": "± 1237.7320006311352"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1942377.2607421875,
            "unit": "ns",
            "range": "± 5778.665523943211"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2582029.7799479165,
            "unit": "ns",
            "range": "± 1274.692622791024"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2685178.1627604165,
            "unit": "ns",
            "range": "± 1239.406912895287"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3462825.1263020835,
            "unit": "ns",
            "range": "± 1857.9919864138171"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 3612820.4088541665,
            "unit": "ns",
            "range": "± 8139.934405483232"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18563140.802083332,
            "unit": "ns",
            "range": "± 133132.79756840892"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 19601110.208333332,
            "unit": "ns",
            "range": "± 23177.35223516996"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 25778430.666666668,
            "unit": "ns",
            "range": "± 14141.744787890684"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26581841.354166668,
            "unit": "ns",
            "range": "± 20338.658362191898"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 35956757.08888888,
            "unit": "ns",
            "range": "± 71115.84629897345"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36559718.71428571,
            "unit": "ns",
            "range": "± 42314.88812794581"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "588c6bcbaeceafa6cd75636d1bd3553b30d632e2",
          "message": "chore: bump Abstractions to 0.14.1 and TestKit to 0.9.0\n\n- Wolfgang.Etl.Abstractions 0.12.0 -> 0.14.1 (src; two-minor jump, API compatible)\n- Microsoft.Bcl.AsyncInterfaces 10.0.5 -> 10.0.9 (src + both test projects)\n- Wolfgang.Etl.TestKit 0.8.0 -> 0.9.0 (examples: BasicChain, LinqOps)\n\nClean bump: no dispose-pattern or Report-property collisions. All 262\nunit tests pass; multi-TFM Release build and both examples build clean.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-06-25T20:57:32-04:00",
          "tree_id": "fb6de1389c0c274e7d4cdf30b225c97635b14952",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/588c6bcbaeceafa6cd75636d1bd3553b30d632e2"
        },
        "date": 1782435709396,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10078107.817708334,
            "unit": "ns",
            "range": "± 2952.97715206675"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5139556.010416667,
            "unit": "ns",
            "range": "± 2757.22547225103"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10132966.46875,
            "unit": "ns",
            "range": "± 7283.995752893726"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5151041.520833333,
            "unit": "ns",
            "range": "± 4905.201646257779"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10079492.140625,
            "unit": "ns",
            "range": "± 2077.349491812298"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5146661.15625,
            "unit": "ns",
            "range": "± 1754.8280909665239"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10090574.463541666,
            "unit": "ns",
            "range": "± 19649.61658870445"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5135990.53125,
            "unit": "ns",
            "range": "± 2042.3036224726102"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10081627.140625,
            "unit": "ns",
            "range": "± 1764.1286924998335"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5138603.260416667,
            "unit": "ns",
            "range": "± 1267.4248684397373"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10082130.979166666,
            "unit": "ns",
            "range": "± 1515.779160517879"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5161404.901041667,
            "unit": "ns",
            "range": "± 15967.815544898407"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18765.142690022785,
            "unit": "ns",
            "range": "± 247.6480029766746"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21669.464345296223,
            "unit": "ns",
            "range": "± 99.4575841126269"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26023.776412963867,
            "unit": "ns",
            "range": "± 64.53413012432696"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 40373.414723714195,
            "unit": "ns",
            "range": "± 439.24825170366415"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35622.01066080729,
            "unit": "ns",
            "range": "± 119.76849248058"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 50997.72615559896,
            "unit": "ns",
            "range": "± 253.27008300999802"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1827672.4986979167,
            "unit": "ns",
            "range": "± 3906.2056904915316"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2160223.58984375,
            "unit": "ns",
            "range": "± 737.0182283028745"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2547430.8411458335,
            "unit": "ns",
            "range": "± 1020.8963944427655"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3453880.7942708335,
            "unit": "ns",
            "range": "± 5986.063705044598"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3494986.4296875,
            "unit": "ns",
            "range": "± 1385.4094795879673"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4993933.088541667,
            "unit": "ns",
            "range": "± 2626.905299626612"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18389925.302083332,
            "unit": "ns",
            "range": "± 16204.526415327666"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21929189.375,
            "unit": "ns",
            "range": "± 22034.210458695496"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26674193.270833332,
            "unit": "ns",
            "range": "± 37817.43377913152"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36063238.428571425,
            "unit": "ns",
            "range": "± 230260.59518271583"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 35568579.11111111,
            "unit": "ns",
            "range": "± 240166.11605263228"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 50456481.96666667,
            "unit": "ns",
            "range": "± 160492.2325613995"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "8437f34b0c5eac56b2b0fc114bdb1555265bd8fa",
          "message": "chore: prepare v0.2.0 release\n\n- Bump <Version>/<AssemblyVersion>/<FileVersion> 0.1.1 -> 0.2.0\n- Add CHANGELOG [0.2.0] section (breaking ChunkTransformer IReadOnlyList<T>\n  return, optional IProgress<int> sink, Abstractions 0.14.1 / Bcl 10.0.9)\n\nMINOR bump: driven by the breaking ChunkTransformer return-type change on 0.x.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-06-26T11:51:07-04:00",
          "tree_id": "63f5657193b0f3ca70fd083758ba28ae6bc24d5f",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/8437f34b0c5eac56b2b0fc114bdb1555265bd8fa"
        },
        "date": 1782489327799,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10061653.986979166,
            "unit": "ns",
            "range": "± 2046.1052218042603"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5166172.5234375,
            "unit": "ns",
            "range": "± 6910.239502024644"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10065230.494791666,
            "unit": "ns",
            "range": "± 11978.819063928679"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5176587.30859375,
            "unit": "ns",
            "range": "± 16264.68601353735"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10057377.190104166,
            "unit": "ns",
            "range": "± 4289.35037835501"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5182048.276041667,
            "unit": "ns",
            "range": "± 5430.541797768018"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10054152.364583334,
            "unit": "ns",
            "range": "± 5981.22262835653"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5169255.99609375,
            "unit": "ns",
            "range": "± 6977.41868151054"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10053660.9921875,
            "unit": "ns",
            "range": "± 367.50297983220065"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5167499.235677083,
            "unit": "ns",
            "range": "± 7846.316796210808"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10060167.1953125,
            "unit": "ns",
            "range": "± 3481.6187267206546"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5169782.567708333,
            "unit": "ns",
            "range": "± 9667.48685532702"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 20578.135904947918,
            "unit": "ns",
            "range": "± 238.28776024753458"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 29002.9341023763,
            "unit": "ns",
            "range": "± 25.36774492668921"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 28970.932647705078,
            "unit": "ns",
            "range": "± 11.34027820964479"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 44352.26678466797,
            "unit": "ns",
            "range": "± 131.69058507958275"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 38117.92785644531,
            "unit": "ns",
            "range": "± 330.9691889702068"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 67275.15201822917,
            "unit": "ns",
            "range": "± 379.2647012083641"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 2086069.689453125,
            "unit": "ns",
            "range": "± 17644.912002497113"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2927143.5143229165,
            "unit": "ns",
            "range": "± 11701.814631745168"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2849715.9329427085,
            "unit": "ns",
            "range": "± 20185.092357056375"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 4485120.32421875,
            "unit": "ns",
            "range": "± 15176.424171651188"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3846316.1100260415,
            "unit": "ns",
            "range": "± 4550.5973666247955"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 6168619.3203125,
            "unit": "ns",
            "range": "± 13290.842336012132"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20464721.197916668,
            "unit": "ns",
            "range": "± 145623.76594576816"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 30089764.583333332,
            "unit": "ns",
            "range": "± 155218.06102060553"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 28205674.354166668,
            "unit": "ns",
            "range": "± 97198.95017876396"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 44176022.88888889,
            "unit": "ns",
            "range": "± 112626.21255810151"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 38224910.71428572,
            "unit": "ns",
            "range": "± 79169.7871661522"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 61928341,
            "unit": "ns",
            "range": "± 621835.2326088253"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a491cfca5bc530dcb93320c574e3e880f0eaebc8",
          "message": "Merge pull request #141 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-a2b6323b9f\n\nBump the dotnet-dependencies group with 7 updates",
          "timestamp": "2026-07-09T16:50:59-04:00",
          "tree_id": "e7dad5d345b92d5e5aad55fe4105a89feec17c73",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/a491cfca5bc530dcb93320c574e3e880f0eaebc8"
        },
        "date": 1783630515835,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10081139.4609375,
            "unit": "ns",
            "range": "± 1363.8789642419017"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5154235.75390625,
            "unit": "ns",
            "range": "± 2543.8218622637773"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10083793.229166666,
            "unit": "ns",
            "range": "± 3090.5892954180235"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5149975.515625,
            "unit": "ns",
            "range": "± 1611.8251424378893"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10084075.760416666,
            "unit": "ns",
            "range": "± 758.7536813796435"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5139242.49609375,
            "unit": "ns",
            "range": "± 1182.8816913640012"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10078222.427083334,
            "unit": "ns",
            "range": "± 1994.641938047749"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5149623.231770833,
            "unit": "ns",
            "range": "± 1970.1992115486314"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10081415.822916666,
            "unit": "ns",
            "range": "± 2602.972310447872"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5144827.731770833,
            "unit": "ns",
            "range": "± 10588.989449176388"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10060498.567708334,
            "unit": "ns",
            "range": "± 3543.5775240604926"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5154571.71875,
            "unit": "ns",
            "range": "± 23844.72240357092"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18715.807525634766,
            "unit": "ns",
            "range": "± 72.66632423453899"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22122.324432373047,
            "unit": "ns",
            "range": "± 201.6372923549098"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25939.891031901043,
            "unit": "ns",
            "range": "± 34.58910371760876"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 44304.83435058594,
            "unit": "ns",
            "range": "± 105.73159517361566"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 34976.46315511068,
            "unit": "ns",
            "range": "± 141.16273138385347"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 56200.64400227865,
            "unit": "ns",
            "range": "± 44.56202479313813"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1756003.8665364583,
            "unit": "ns",
            "range": "± 29015.29418664741"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2142259.5598958335,
            "unit": "ns",
            "range": "± 903.6853828288412"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2632695.08203125,
            "unit": "ns",
            "range": "± 1599.6302810609195"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3522327.4231770835,
            "unit": "ns",
            "range": "± 2145.4029638458705"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3496855.0234375,
            "unit": "ns",
            "range": "± 11578.665745565204"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4979691.122395833,
            "unit": "ns",
            "range": "± 6004.354909662227"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18022619.40625,
            "unit": "ns",
            "range": "± 15848.353475111233"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21242010.78125,
            "unit": "ns",
            "range": "± 168017.2686093204"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 25384927.520833332,
            "unit": "ns",
            "range": "± 14136.034569977777"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 35241424.97777778,
            "unit": "ns",
            "range": "± 239981.04388092857"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36412721.62222222,
            "unit": "ns",
            "range": "± 29064.419325989256"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 49647365.63333333,
            "unit": "ns",
            "range": "± 158600.98569026266"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e109dde3dab624742633143e8ae571f92c18d612",
          "message": "Merge pull request #142 from Chris-Wolfgang/chore/release-v0.2.1\n\nchore: release v0.2.1",
          "timestamp": "2026-07-11T20:53:42-04:00",
          "tree_id": "c9b71880283d29931cdfef23a918284180dc4117",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/e109dde3dab624742633143e8ae571f92c18d612"
        },
        "date": 1783817879832,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10119247.932291666,
            "unit": "ns",
            "range": "± 3996.5823605954606"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5137085.84375,
            "unit": "ns",
            "range": "± 3831.863103400314"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10071837.677083334,
            "unit": "ns",
            "range": "± 1764.1278891593704"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5131507.963541667,
            "unit": "ns",
            "range": "± 1503.8048592716011"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10116423.364583334,
            "unit": "ns",
            "range": "± 2220.68589891809"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5141748.78125,
            "unit": "ns",
            "range": "± 6137.909396047596"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10136638.869791666,
            "unit": "ns",
            "range": "± 15802.727379581735"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5136970.609375,
            "unit": "ns",
            "range": "± 1247.0197869561086"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10069491.736979166,
            "unit": "ns",
            "range": "± 3289.1415227418156"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5140161.8359375,
            "unit": "ns",
            "range": "± 1410.3822808592076"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10105810.09375,
            "unit": "ns",
            "range": "± 46183.0511615948"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5132655.395833333,
            "unit": "ns",
            "range": "± 688.5390982828027"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18842.178517659504,
            "unit": "ns",
            "range": "± 66.36902408613571"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21701.29916890462,
            "unit": "ns",
            "range": "± 87.43910529232998"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25690.74351501465,
            "unit": "ns",
            "range": "± 60.10892664771992"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 35466.051920572914,
            "unit": "ns",
            "range": "± 90.50768022215435"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36038.2705078125,
            "unit": "ns",
            "range": "± 259.3817847297438"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 50347.93295288086,
            "unit": "ns",
            "range": "± 9.535568766947561"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1923183.111328125,
            "unit": "ns",
            "range": "± 1370.8127831874565"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2147415.1901041665,
            "unit": "ns",
            "range": "± 3343.6449168499335"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2579491.0377604165,
            "unit": "ns",
            "range": "± 8863.11943599737"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3569357.5325520835,
            "unit": "ns",
            "range": "± 3545.13492918715"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3497683.6692708335,
            "unit": "ns",
            "range": "± 3186.660491900933"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5028976.567708333,
            "unit": "ns",
            "range": "± 40603.48308404308"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 17889243.6875,
            "unit": "ns",
            "range": "± 43982.69347155419"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21232057.041666668,
            "unit": "ns",
            "range": "± 67453.84562015416"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26213606.177083332,
            "unit": "ns",
            "range": "± 25751.987782429907"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 34296438.42222222,
            "unit": "ns",
            "range": "± 61842.73460883764"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 35352375.666666664,
            "unit": "ns",
            "range": "± 53714.673707865506"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 50625022.9,
            "unit": "ns",
            "range": "± 210211.4845154061"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d38f478c14226be0283dea637b2633e919201d70",
          "message": "Merge pull request #165 from Chris-Wolfgang/dependabot/github_actions/github-actions-25f4b29175\n\nbuild(deps): bump actions/setup-dotnet from 5 to 6 in the github-actions group",
          "timestamp": "2026-07-21T16:11:55-04:00",
          "tree_id": "96151f627db23562b6b4dc0c5622ae26ce955a4d",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/d38f478c14226be0283dea637b2633e919201d70"
        },
        "date": 1784664970702,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10123729.427083334,
            "unit": "ns",
            "range": "± 1041.1304781076487"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5168596.088541667,
            "unit": "ns",
            "range": "± 1583.7905187773342"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10117723.755208334,
            "unit": "ns",
            "range": "± 1219.2555127833025"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5189049.8515625,
            "unit": "ns",
            "range": "± 40574.36126845322"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10118781.34375,
            "unit": "ns",
            "range": "± 358.66442624589473"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5162980.899739583,
            "unit": "ns",
            "range": "± 6177.9226650404535"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10115104.447916666,
            "unit": "ns",
            "range": "± 2536.2085667634574"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5172848.385416667,
            "unit": "ns",
            "range": "± 7606.192412775392"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10114899.130208334,
            "unit": "ns",
            "range": "± 921.1762222319891"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5174730.252604167,
            "unit": "ns",
            "range": "± 13493.109778825574"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10115580.700520834,
            "unit": "ns",
            "range": "± 1213.805605194061"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5164511.3984375,
            "unit": "ns",
            "range": "± 1102.3344059390915"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18848.977920532227,
            "unit": "ns",
            "range": "± 23.139966798561634"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 20856.015655517578,
            "unit": "ns",
            "range": "± 110.82242654399907"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25119.689509073894,
            "unit": "ns",
            "range": "± 54.1019341841329"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 35963.45375569662,
            "unit": "ns",
            "range": "± 89.27825629253296"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 34973.04619344076,
            "unit": "ns",
            "range": "± 181.46940551789288"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 54185.29717000326,
            "unit": "ns",
            "range": "± 148.92848721607123"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1865823.3645833333,
            "unit": "ns",
            "range": "± 683.3171771547803"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2050249.8111979167,
            "unit": "ns",
            "range": "± 836.7323407248293"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2498173.1888020835,
            "unit": "ns",
            "range": "± 4909.398760661274"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3582459.5208333335,
            "unit": "ns",
            "range": "± 2792.6129710688238"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3196038.77734375,
            "unit": "ns",
            "range": "± 2306.1417391277723"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5013544.028645833,
            "unit": "ns",
            "range": "± 1554.869181523386"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 17834975.125,
            "unit": "ns",
            "range": "± 56139.4634049655"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20592255.354166668,
            "unit": "ns",
            "range": "± 29946.23527847601"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26631020.947916668,
            "unit": "ns",
            "range": "± 50331.06672270754"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 35703019.73333333,
            "unit": "ns",
            "range": "± 3351.488513749574"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34644532.86666667,
            "unit": "ns",
            "range": "± 283015.9475878903"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 51094739.633333325,
            "unit": "ns",
            "range": "± 93081.95495929262"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8c7ae368efce2bb5c9419031ca3033c64d289ce1",
          "message": "Merge pull request #168 from Chris-Wolfgang/release/0.3.0-code\n\nRelease 0.3.0 (1/2 — code, full CI)",
          "timestamp": "2026-07-21T22:44:23-04:00",
          "tree_id": "ec540d6408064e40cefc62117a44e23a75e4a6dc",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/8c7ae368efce2bb5c9419031ca3033c64d289ce1"
        },
        "date": 1784688516807,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10120374.015625,
            "unit": "ns",
            "range": "± 2101.8872834535514"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5163929.591145833,
            "unit": "ns",
            "range": "± 1401.937739239144"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10135738.78125,
            "unit": "ns",
            "range": "± 25799.651584906875"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5157461.5390625,
            "unit": "ns",
            "range": "± 2003.6058551497915"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10116511.078125,
            "unit": "ns",
            "range": "± 491.52385640578586"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5156098.536458333,
            "unit": "ns",
            "range": "± 2890.886764882682"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10113876.1875,
            "unit": "ns",
            "range": "± 1748.166839249493"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5173263.736979167,
            "unit": "ns",
            "range": "± 9986.674721678002"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10116778.567708334,
            "unit": "ns",
            "range": "± 285.0579934885053"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5164319.416666667,
            "unit": "ns",
            "range": "± 1978.7982199517"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10117090.096354166,
            "unit": "ns",
            "range": "± 1238.7940730615699"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5156494.733072917,
            "unit": "ns",
            "range": "± 1669.0335613980562"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19115.001251220703,
            "unit": "ns",
            "range": "± 630.0023861908023"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 20881.226282755535,
            "unit": "ns",
            "range": "± 237.893276580392"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 24781.20863342285,
            "unit": "ns",
            "range": "± 64.41603367797768"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 40870.26963297526,
            "unit": "ns",
            "range": "± 71.17682797759812"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 34917.55577596029,
            "unit": "ns",
            "range": "± 223.44055022432124"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 52090.550048828125,
            "unit": "ns",
            "range": "± 136.64584277110768"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1772732.2516276042,
            "unit": "ns",
            "range": "± 5057.706869767003"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2055070.64453125,
            "unit": "ns",
            "range": "± 4277.866447099318"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2660640.9700520835,
            "unit": "ns",
            "range": "± 6831.201726300503"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3554389.9401041665,
            "unit": "ns",
            "range": "± 2713.144296208918"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3212390.8151041665,
            "unit": "ns",
            "range": "± 4930.21018906876"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5087616.380208333,
            "unit": "ns",
            "range": "± 1757.3029782438098"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18538263.333333332,
            "unit": "ns",
            "range": "± 98461.53331700199"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20450557.729166668,
            "unit": "ns",
            "range": "± 51588.7943316766"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26709487.53125,
            "unit": "ns",
            "range": "± 314015.6229424961"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 35892338,
            "unit": "ns",
            "range": "± 463431.177478545"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 35045476.26666667,
            "unit": "ns",
            "range": "± 244253.86519945046"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 50844526.4,
            "unit": "ns",
            "range": "± 40260.960337650875"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "072d75a403e76f39068355b04ec4e5d93ceaf110",
          "message": "Merge pull request #176 from Chris-Wolfgang/chore/abstractions-0.20\n\nbuild: bump Abstractions 0.16.0 → 0.20.0 (folds into 0.3.0)",
          "timestamp": "2026-08-02T20:34:26-04:00",
          "tree_id": "983aef869f32191299e7b99ee1612147be3cff13",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/072d75a403e76f39068355b04ec4e5d93ceaf110"
        },
        "date": 1785717530850,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10127391.768229166,
            "unit": "ns",
            "range": "± 1424.0065031724657"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5141567.854166667,
            "unit": "ns",
            "range": "± 3789.2280419405924"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10067235.96875,
            "unit": "ns",
            "range": "± 3842.2660188258474"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5144170.609375,
            "unit": "ns",
            "range": "± 1987.7359137791032"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10074916.489583334,
            "unit": "ns",
            "range": "± 653.832591119689"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5138793.203125,
            "unit": "ns",
            "range": "± 267.9315800796985"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10081322.0625,
            "unit": "ns",
            "range": "± 1442.3818672347952"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5151473.958333333,
            "unit": "ns",
            "range": "± 598.9394285796011"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10081693.1640625,
            "unit": "ns",
            "range": "± 2153.0281029199064"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5153685.479166667,
            "unit": "ns",
            "range": "± 845.3918112535188"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10076860.994791666,
            "unit": "ns",
            "range": "± 3650.1069434760193"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5158828.578125,
            "unit": "ns",
            "range": "± 25646.78518383082"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18606.659881591797,
            "unit": "ns",
            "range": "± 89.80880566148946"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21791.674082438152,
            "unit": "ns",
            "range": "± 106.46334385100225"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25900.892812093098,
            "unit": "ns",
            "range": "± 73.66874737488598"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 34686.45884195963,
            "unit": "ns",
            "range": "± 155.41073571549717"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35309.7805074056,
            "unit": "ns",
            "range": "± 117.08996595505697"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 55858.9052734375,
            "unit": "ns",
            "range": "± 75.55242668197972"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1812898.3385416667,
            "unit": "ns",
            "range": "± 24370.698049171704"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2093069.8671875,
            "unit": "ns",
            "range": "± 1347.6857502036148"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2532163.1640625,
            "unit": "ns",
            "range": "± 11769.381778560362"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3418301.671875,
            "unit": "ns",
            "range": "± 1460.6854371455418"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3532883.55859375,
            "unit": "ns",
            "range": "± 8656.628599591064"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5093428.9921875,
            "unit": "ns",
            "range": "± 8431.279182673823"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18428030.354166668,
            "unit": "ns",
            "range": "± 354751.70393958554"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21005043.864583332,
            "unit": "ns",
            "range": "± 42065.37524629554"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26003666.96875,
            "unit": "ns",
            "range": "± 115997.5662642855"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 34678624.02222222,
            "unit": "ns",
            "range": "± 132193.31542825012"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 35537996.711111106,
            "unit": "ns",
            "range": "± 23997.667191934117"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 50614421,
            "unit": "ns",
            "range": "± 455326.6381465922"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "655b628b6168d8bac1df31c066303ee93441cbc1",
          "message": "Merge pull request #169 from Chris-Wolfgang/release/0.3.0-workflows\n\nRelease 0.3.0 (2/2 — workflows, admin-bypass)",
          "timestamp": "2026-08-08T07:40:58-04:00",
          "tree_id": "585f5b663cd801605bb27647403f6b35990c70a4",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/655b628b6168d8bac1df31c066303ee93441cbc1"
        },
        "date": 1786189514321,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10116313.018229166,
            "unit": "ns",
            "range": "± 9895.431824113442"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5135111.533854167,
            "unit": "ns",
            "range": "± 3690.898173420452"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10114100.1484375,
            "unit": "ns",
            "range": "± 1699.9501047508948"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5134185.765625,
            "unit": "ns",
            "range": "± 1098.8881136142459"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10111557.098958334,
            "unit": "ns",
            "range": "± 5374.052155351747"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5139848.572916667,
            "unit": "ns",
            "range": "± 3802.814402930811"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10069559.703125,
            "unit": "ns",
            "range": "± 3042.073143114189"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5133391.25,
            "unit": "ns",
            "range": "± 334.02075386669"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10116209.411458334,
            "unit": "ns",
            "range": "± 6892.143215971094"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5140558.861979167,
            "unit": "ns",
            "range": "± 8811.890390422928"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10066491.651041666,
            "unit": "ns",
            "range": "± 1794.9795960749861"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5145017.6171875,
            "unit": "ns",
            "range": "± 9100.794401739708"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19307.270741780598,
            "unit": "ns",
            "range": "± 154.61865819519647"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22165.631998697918,
            "unit": "ns",
            "range": "± 159.79421609059983"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25960.097513834637,
            "unit": "ns",
            "range": "± 48.90948232309479"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 34148.02380371094,
            "unit": "ns",
            "range": "± 63.64830521398554"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35393.18428548177,
            "unit": "ns",
            "range": "± 187.66129275831528"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 55883.90756225586,
            "unit": "ns",
            "range": "± 169.09943343876756"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1811328.564453125,
            "unit": "ns",
            "range": "± 1208.533433463549"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2129709.5494791665,
            "unit": "ns",
            "range": "± 124.59750784335432"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2571080.19140625,
            "unit": "ns",
            "range": "± 9543.870514045664"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3668802.6432291665,
            "unit": "ns",
            "range": "± 2970.9136442047966"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3541488.8743489585,
            "unit": "ns",
            "range": "± 4583.798257150378"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5252702.0625,
            "unit": "ns",
            "range": "± 12969.31865563328"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18223520.291666668,
            "unit": "ns",
            "range": "± 64176.13162772857"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21319498.635416668,
            "unit": "ns",
            "range": "± 60486.1427617004"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26147850.729166668,
            "unit": "ns",
            "range": "± 56712.54185878385"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 34390563.177777775,
            "unit": "ns",
            "range": "± 194005.7287351667"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 35868136.52380952,
            "unit": "ns",
            "range": "± 27324.04828162544"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 50044954.9,
            "unit": "ns",
            "range": "± 152179.4180938065"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4f204e436f2bc1b7f0d44460caeeea812b9f1e53",
          "message": "Merge pull request #204 from Chris-Wolfgang/protected/0.4.0-workflows\n\nci: 0.4.0 workflow changes (protected-only, ahead of #203)",
          "timestamp": "2026-08-10T18:51:20-04:00",
          "tree_id": "d126bb885473ec6d3093f0840db80c03209b7960",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/4f204e436f2bc1b7f0d44460caeeea812b9f1e53"
        },
        "date": 1786402536543,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10122972.104166666,
            "unit": "ns",
            "range": "± 3482.8750630292816"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5158908.583333333,
            "unit": "ns",
            "range": "± 1161.7370200819714"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10117101.213541666,
            "unit": "ns",
            "range": "± 764.5484086206374"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5155989.38671875,
            "unit": "ns",
            "range": "± 1804.847891428485"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10158545.989583334,
            "unit": "ns",
            "range": "± 73034.68121621457"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5160574.291666667,
            "unit": "ns",
            "range": "± 9947.398440682431"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10120882.8046875,
            "unit": "ns",
            "range": "± 1606.0824138165212"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5156186.580729167,
            "unit": "ns",
            "range": "± 1209.8426962840213"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10129234.916666666,
            "unit": "ns",
            "range": "± 529.6226246990389"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5156364.815104167,
            "unit": "ns",
            "range": "± 939.9054600134106"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10122533.322916666,
            "unit": "ns",
            "range": "± 970.9475996635027"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5166095.803385417,
            "unit": "ns",
            "range": "± 1244.3569530905975"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 17470.490158081055,
            "unit": "ns",
            "range": "± 158.69428273731134"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 20941.854365030926,
            "unit": "ns",
            "range": "± 95.07665310908124"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 24975.779851277668,
            "unit": "ns",
            "range": "± 59.80013305267048"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 36160.72939046224,
            "unit": "ns",
            "range": "± 171.85186061412227"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 34813.14833577474,
            "unit": "ns",
            "range": "± 198.179756949057"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 54850.45340983073,
            "unit": "ns",
            "range": "± 202.5428777786197"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1859166.5146484375,
            "unit": "ns",
            "range": "± 293.7513838780048"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2039897.3333333333,
            "unit": "ns",
            "range": "± 158.80699786919004"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2517504.8385416665,
            "unit": "ns",
            "range": "± 818.919461644946"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3446812.2252604165,
            "unit": "ns",
            "range": "± 382.0235566337231"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3209975.1653645835,
            "unit": "ns",
            "range": "± 28695.234633076507"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5696079.9140625,
            "unit": "ns",
            "range": "± 3549.743477094342"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18539260.0625,
            "unit": "ns",
            "range": "± 95701.340608268"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20242746.947916668,
            "unit": "ns",
            "range": "± 38462.37178162195"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26625120.270833332,
            "unit": "ns",
            "range": "± 62305.177990908924"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 35430273.78571429,
            "unit": "ns",
            "range": "± 47696.73250413913"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34374637.62222222,
            "unit": "ns",
            "range": "± 19283.05763125564"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 51855943.6,
            "unit": "ns",
            "range": "± 330753.2018009352"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93843fca7ba03ad167305c254f2ae96cb0affb31",
          "message": "Merge pull request #203 from Chris-Wolfgang/vNext\n\nRelease 0.4.0 — observability operators (Tap/Log/Throttle) + test/supply-chain hardening",
          "timestamp": "2026-08-10T20:50:14-04:00",
          "tree_id": "45ae8c82e9471370097b38fb95ecfcb6fe9ef264",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/93843fca7ba03ad167305c254f2ae96cb0affb31"
        },
        "date": 1786409670354,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10082962.473958334,
            "unit": "ns",
            "range": "± 1936.9235499152119"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5152313.34375,
            "unit": "ns",
            "range": "± 2692.3065284804293"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10087771.317708334,
            "unit": "ns",
            "range": "± 2345.3294041036656"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5151435.76953125,
            "unit": "ns",
            "range": "± 4723.847969373734"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10086448.447916666,
            "unit": "ns",
            "range": "± 2023.4747499185512"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5175621.783854167,
            "unit": "ns",
            "range": "± 40701.855984506605"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10082055.942708334,
            "unit": "ns",
            "range": "± 1652.8267468080835"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5167202.135416667,
            "unit": "ns",
            "range": "± 6831.789702832012"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10090296.473958334,
            "unit": "ns",
            "range": "± 2002.3129231150579"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5152434.3828125,
            "unit": "ns",
            "range": "± 2715.240149511465"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10090029.130208334,
            "unit": "ns",
            "range": "± 1009.9184026509374"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5154899.94921875,
            "unit": "ns",
            "range": "± 19354.38886384449"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18625.760599772137,
            "unit": "ns",
            "range": "± 53.91980515782848"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22217.880981445312,
            "unit": "ns",
            "range": "± 91.15483552305203"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 29629.756281534832,
            "unit": "ns",
            "range": "± 102.47035445499792"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 34627.977783203125,
            "unit": "ns",
            "range": "± 74.19642232270411"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35567.93125406901,
            "unit": "ns",
            "range": "± 95.80969539037547"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 50351.213246663414,
            "unit": "ns",
            "range": "± 139.39912277031883"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1907111.4375,
            "unit": "ns",
            "range": "± 8472.233188004735"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2116060.0091145835,
            "unit": "ns",
            "range": "± 3962.714764334153"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2533590.0403645835,
            "unit": "ns",
            "range": "± 3293.728387313862"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3540537.0755208335,
            "unit": "ns",
            "range": "± 2166.1996522447353"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3590855.3893229165,
            "unit": "ns",
            "range": "± 16808.625100003777"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5193725.0546875,
            "unit": "ns",
            "range": "± 6239.440174387307"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 17919015.760416668,
            "unit": "ns",
            "range": "± 412087.7184855872"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21310742.541666668,
            "unit": "ns",
            "range": "± 20081.699614732344"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 28562680.572916668,
            "unit": "ns",
            "range": "± 16861.655433391676"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 35238171.199999996,
            "unit": "ns",
            "range": "± 211562.5099861919"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36542906.06666667,
            "unit": "ns",
            "range": "± 129607.01608266756"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 52663025.333333336,
            "unit": "ns",
            "range": "± 184295.6383623967"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "876906aa825d2b3dd3fbd4ecd98ec31bbd16be01",
          "message": "Merge pull request #205 from Chris-Wolfgang/chore/baseline-0.4.0\n\nchore: bump PackageValidation baseline 0.3.0 → 0.4.0",
          "timestamp": "2026-08-11T10:26:56-04:00",
          "tree_id": "8e55e1d938503d9bddc1a6b7b1cc0060514acbd3",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/876906aa825d2b3dd3fbd4ecd98ec31bbd16be01"
        },
        "date": 1786458672799,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10123283.104166666,
            "unit": "ns",
            "range": "± 2360.3917803040013"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5171107.026041667,
            "unit": "ns",
            "range": "± 2520.311289586917"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10122903.078125,
            "unit": "ns",
            "range": "± 1606.0274632292203"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5166715.3046875,
            "unit": "ns",
            "range": "± 10071.95932577948"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10122619.971354166,
            "unit": "ns",
            "range": "± 829.680839829279"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5164454.958333333,
            "unit": "ns",
            "range": "± 8085.144928405799"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10121583.783854166,
            "unit": "ns",
            "range": "± 1749.4931563971888"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5169760.87109375,
            "unit": "ns",
            "range": "± 2271.8061886581972"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10122361.96875,
            "unit": "ns",
            "range": "± 2085.964489350209"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5162913.4609375,
            "unit": "ns",
            "range": "± 4544.182797818305"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10110625.651041666,
            "unit": "ns",
            "range": "± 2674.533739772044"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5160253.192708333,
            "unit": "ns",
            "range": "± 1057.753300172915"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18842.138041178387,
            "unit": "ns",
            "range": "± 98.92228806972129"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 20886.971974690754,
            "unit": "ns",
            "range": "± 135.10153059931437"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 24689.964274088543,
            "unit": "ns",
            "range": "± 43.18230199473796"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 40511.34216308594,
            "unit": "ns",
            "range": "± 146.39389977794931"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 34805.11414591471,
            "unit": "ns",
            "range": "± 110.41994535156844"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 51949.80821736654,
            "unit": "ns",
            "range": "± 159.68141236404733"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1862748.4583333333,
            "unit": "ns",
            "range": "± 8617.838879965091"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2066321.9095052083,
            "unit": "ns",
            "range": "± 188.852707778281"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2496526.2174479165,
            "unit": "ns",
            "range": "± 18086.69438539348"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3550429.8294270835,
            "unit": "ns",
            "range": "± 3484.33078608731"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3235578.0846354165,
            "unit": "ns",
            "range": "± 3721.6295895882213"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5118412.677083333,
            "unit": "ns",
            "range": "± 12574.027517991748"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18733586.364583332,
            "unit": "ns",
            "range": "± 99297.93713961013"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20428235.583333332,
            "unit": "ns",
            "range": "± 5082.036930947375"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26725101.083333332,
            "unit": "ns",
            "range": "± 27848.83184224905"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 35509256.80952381,
            "unit": "ns",
            "range": "± 70208.02637211759"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34421767.11111111,
            "unit": "ns",
            "range": "± 48653.67124690041"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 51172477.03703704,
            "unit": "ns",
            "range": "± 103567.79248039865"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "878198f77ce760794bb63dbf0af6a9e5a5e6b656",
          "message": "Merge pull request #211 from Chris-Wolfgang/vNext\n\nRelease 0.5.0",
          "timestamp": "2026-08-13T14:06:58-04:00",
          "tree_id": "c6c52a69e0901b06244889d9776842444c11b6c0",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/878198f77ce760794bb63dbf0af6a9e5a5e6b656"
        },
        "date": 1786644681361,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10102099.645833334,
            "unit": "ns",
            "range": "± 41227.31466151765"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5145383.911458333,
            "unit": "ns",
            "range": "± 1116.9108325563295"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10074870.369791666,
            "unit": "ns",
            "range": "± 1384.9138469979894"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5165751.135416667,
            "unit": "ns",
            "range": "± 50685.92739173408"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10135769.166666666,
            "unit": "ns",
            "range": "± 5206.271101898011"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5142819.221354167,
            "unit": "ns",
            "range": "± 415.3901607116473"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10132272.578125,
            "unit": "ns",
            "range": "± 9391.431815238995"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5141543.962239583,
            "unit": "ns",
            "range": "± 1538.2494962507405"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10065302.817708334,
            "unit": "ns",
            "range": "± 604.98135308568"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5153898.041666667,
            "unit": "ns",
            "range": "± 19037.321187452344"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10111499.46875,
            "unit": "ns",
            "range": "± 8606.722531494253"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5145833.447916667,
            "unit": "ns",
            "range": "± 735.9746611144785"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18911.400619506836,
            "unit": "ns",
            "range": "± 51.274146965672735"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22198.537455240887,
            "unit": "ns",
            "range": "± 73.56554656253817"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 27009.35773722331,
            "unit": "ns",
            "range": "± 53.57098928702401"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37300.71875,
            "unit": "ns",
            "range": "± 99.02101553592233"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35796.487630208336,
            "unit": "ns",
            "range": "± 268.6647859038849"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 61548.29170735677,
            "unit": "ns",
            "range": "± 1611.8855879042544"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1847019.4466145833,
            "unit": "ns",
            "range": "± 2327.174324996274"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2180301.9231770835,
            "unit": "ns",
            "range": "± 2273.7546687596396"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2590518.37109375,
            "unit": "ns",
            "range": "± 8187.543962210702"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3727224.74609375,
            "unit": "ns",
            "range": "± 7091.53471415827"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3470745.859375,
            "unit": "ns",
            "range": "± 5566.742081559299"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5471643.278645833,
            "unit": "ns",
            "range": "± 4152.700251455469"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18979220.895833332,
            "unit": "ns",
            "range": "± 373038.1948389776"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22484378.552083332,
            "unit": "ns",
            "range": "± 38660.94384852903"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26300294.614583332,
            "unit": "ns",
            "range": "± 40713.94643462576"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 38217210.452380955,
            "unit": "ns",
            "range": "± 9640.25275552931"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36623445.80952381,
            "unit": "ns",
            "range": "± 67827.30292908671"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 58661978.96296296,
            "unit": "ns",
            "range": "± 44572.57444102022"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c0748d1e8171189eab5f93712f849caea597f079",
          "message": "Merge pull request #212 from Chris-Wolfgang/claude/zen-swirles-63805d\n\nchore(security): silence InspectCode noise-floor in non-src projects (#208)",
          "timestamp": "2026-08-14T12:21:41-04:00",
          "tree_id": "04ea6e68ed4f9eecb12ca1d64522f79572d2788a",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/c0748d1e8171189eab5f93712f849caea597f079"
        },
        "date": 1786724763939,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10064260.817708334,
            "unit": "ns",
            "range": "± 7632.151018137391"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5141171.888020833,
            "unit": "ns",
            "range": "± 5978.259128207796"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10076346.598958334,
            "unit": "ns",
            "range": "± 11269.69914208055"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5131156.130208333,
            "unit": "ns",
            "range": "± 3128.9185680969813"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10072929.098958334,
            "unit": "ns",
            "range": "± 268.5720133426256"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5135118.033854167,
            "unit": "ns",
            "range": "± 2420.063258207603"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10071391.140625,
            "unit": "ns",
            "range": "± 2798.4789739040048"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5152246.265625,
            "unit": "ns",
            "range": "± 12810.592584697"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10070203.015625,
            "unit": "ns",
            "range": "± 3903.995120686468"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5136566.328125,
            "unit": "ns",
            "range": "± 530.4724419399323"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10069788.161458334,
            "unit": "ns",
            "range": "± 8061.399610051157"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5155263.84375,
            "unit": "ns",
            "range": "± 26512.292963131327"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18444.892252604168,
            "unit": "ns",
            "range": "± 309.5145896519615"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22311.285059611004,
            "unit": "ns",
            "range": "± 124.28964901427906"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26349.087768554688,
            "unit": "ns",
            "range": "± 13.019643230175555"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37169.10040283203,
            "unit": "ns",
            "range": "± 137.447018705362"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36165.20398966471,
            "unit": "ns",
            "range": "± 196.31066597500876"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 59309.26094563802,
            "unit": "ns",
            "range": "± 158.95559507962338"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1827831.7005208333,
            "unit": "ns",
            "range": "± 1213.5329187850764"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2183666.3776041665,
            "unit": "ns",
            "range": "± 12085.393406027904"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2698026.787109375,
            "unit": "ns",
            "range": "± 5138.3547553603385"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3633085.4375,
            "unit": "ns",
            "range": "± 4422.947979504929"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3560891.4192708335,
            "unit": "ns",
            "range": "± 54541.98218384459"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5436415.010416667,
            "unit": "ns",
            "range": "± 4572.031467468514"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 17365476.260416668,
            "unit": "ns",
            "range": "± 335708.681484342"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21787438.5625,
            "unit": "ns",
            "range": "± 12517.14421541792"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26115191.364583332,
            "unit": "ns",
            "range": "± 59764.6290312792"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36299871.85714286,
            "unit": "ns",
            "range": "± 82122.34456654933"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 35585570.61904762,
            "unit": "ns",
            "range": "± 48415.93702540287"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 56843783.5,
            "unit": "ns",
            "range": "± 1091487.7679146589"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "40d48a287c01ffa9140e6c2350f9677ea67b288b",
          "message": "Merge pull request #215 from Chris-Wolfgang/chore/baseline-0.5.0\n\nchore(release): advance PackageValidation baseline to 0.5.0",
          "timestamp": "2026-08-14T14:37:28-04:00",
          "tree_id": "5de43b26f8bb977d9dc89a4f9731c9427c8fecca",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/40d48a287c01ffa9140e6c2350f9677ea67b288b"
        },
        "date": 1786732901683,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10065684.901041666,
            "unit": "ns",
            "range": "± 3252.570580808051"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5133237.6171875,
            "unit": "ns",
            "range": "± 1799.9916351632623"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10076621.630208334,
            "unit": "ns",
            "range": "± 9916.78943208023"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5133515.114583333,
            "unit": "ns",
            "range": "± 1451.4574884296776"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10064889.098958334,
            "unit": "ns",
            "range": "± 3604.1236583002615"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5138201.817708333,
            "unit": "ns",
            "range": "± 6244.310218862876"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10063003.739583334,
            "unit": "ns",
            "range": "± 3008.1765770048733"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5134455.138020833,
            "unit": "ns",
            "range": "± 1484.141343150499"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10074827.026041666,
            "unit": "ns",
            "range": "± 6641.784851142835"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5140975.083333333,
            "unit": "ns",
            "range": "± 15164.465455737234"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10125342.072916666,
            "unit": "ns",
            "range": "± 12377.90875513598"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5135958.5859375,
            "unit": "ns",
            "range": "± 1987.0961647511551"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18811.77210489909,
            "unit": "ns",
            "range": "± 100.7585912358495"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 27176.04993693034,
            "unit": "ns",
            "range": "± 95.23834341625924"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25809.241353352863,
            "unit": "ns",
            "range": "± 77.79570419455479"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37278.95546468099,
            "unit": "ns",
            "range": "± 29.662655384178116"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35470.82005818685,
            "unit": "ns",
            "range": "± 113.15534958065919"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 63099.04842122396,
            "unit": "ns",
            "range": "± 160.9379188977657"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1817870.3977864583,
            "unit": "ns",
            "range": "± 4097.044219243402"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2183649.8372395835,
            "unit": "ns",
            "range": "± 15729.9952490838"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2581833.1458333335,
            "unit": "ns",
            "range": "± 5218.7199984611025"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3848160.8177083335,
            "unit": "ns",
            "range": "± 4176.525852815842"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3505319.3411458335,
            "unit": "ns",
            "range": "± 8319.527036516753"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5469359.619791667,
            "unit": "ns",
            "range": "± 1865.481256441774"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18790161.854166668,
            "unit": "ns",
            "range": "± 22640.10836505814"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22011950.895833332,
            "unit": "ns",
            "range": "± 64084.30660822785"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26033509.770833332,
            "unit": "ns",
            "range": "± 39882.31021281814"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36610170.833333336,
            "unit": "ns",
            "range": "± 38171.62030783029"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 35600083.00000001,
            "unit": "ns",
            "range": "± 13880.505592192654"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 59697851.666666664,
            "unit": "ns",
            "range": "± 66744.08162887263"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ff2805cc9064f5338a6b7e589da35fba99f19359",
          "message": "Merge pull request #228 from Chris-Wolfgang/claude/bump-safe-packages\n\nbuild: bump 9 nuget packages (patch/minor, no code changes required)",
          "timestamp": "2026-08-17T21:51:31-04:00",
          "tree_id": "18b9a5009a2b64bcc291a40ca09b3add87991432",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/ff2805cc9064f5338a6b7e589da35fba99f19359"
        },
        "date": 1787018208112,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10128155.825520834,
            "unit": "ns",
            "range": "± 943.4582958401411"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5171306.790364583,
            "unit": "ns",
            "range": "± 2678.6940976655023"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10121635.78125,
            "unit": "ns",
            "range": "± 118.24196321625574"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5157667.596354167,
            "unit": "ns",
            "range": "± 1373.488178933212"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10120250.380208334,
            "unit": "ns",
            "range": "± 1634.4225657315174"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5160565.197916667,
            "unit": "ns",
            "range": "± 4550.708199925585"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10121631.958333334,
            "unit": "ns",
            "range": "± 1343.7536967911842"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5157455.380208333,
            "unit": "ns",
            "range": "± 808.0008067640048"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10120880.833333334,
            "unit": "ns",
            "range": "± 1127.0383058507007"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5171838.341145833,
            "unit": "ns",
            "range": "± 7326.948537862484"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10125649.260416666,
            "unit": "ns",
            "range": "± 918.2239108583511"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5169800.549479167,
            "unit": "ns",
            "range": "± 837.7795420368662"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18786.445673624676,
            "unit": "ns",
            "range": "± 75.21095432735665"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21543.71939086914,
            "unit": "ns",
            "range": "± 110.81760473822116"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25153.71821085612,
            "unit": "ns",
            "range": "± 65.05940022935214"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 38469.484924316406,
            "unit": "ns",
            "range": "± 144.30306390105358"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35291.494466145836,
            "unit": "ns",
            "range": "± 285.2507278398667"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 60086.12303670248,
            "unit": "ns",
            "range": "± 116.23630562365435"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1847019.2669270833,
            "unit": "ns",
            "range": "± 520.19601737178"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2087907.0930989583,
            "unit": "ns",
            "range": "± 630.271395162641"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2484031.20703125,
            "unit": "ns",
            "range": "± 4639.303282403643"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3950961.4609375,
            "unit": "ns",
            "range": "± 8367.147050698068"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3226320.3671875,
            "unit": "ns",
            "range": "± 765.8527646006828"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 6332099.497395833,
            "unit": "ns",
            "range": "± 2108.5551486794902"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18816647.395833332,
            "unit": "ns",
            "range": "± 81727.94935095125"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20788597.28125,
            "unit": "ns",
            "range": "± 8133.23285951351"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26576652.8125,
            "unit": "ns",
            "range": "± 159767.2712038141"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36982172.52380952,
            "unit": "ns",
            "range": "± 19609.086228222965"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34490130.73333333,
            "unit": "ns",
            "range": "± 38383.341910666524"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 58032620.518518515,
            "unit": "ns",
            "range": "± 64033.85377816205"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "92444aeba8fe8c68ca203e5b8eec98fa41b7ac8c",
          "message": "Merge pull request #230 from Chris-Wolfgang/claude/fix-sonar-3-alerts\n\nchore: address 3 new InspectCode alerts from SonarAnalyzer 10.32 bump",
          "timestamp": "2026-08-18T13:38:51-04:00",
          "tree_id": "8705a6e905d4119a070eed86c47f18fc1e64badf",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/92444aeba8fe8c68ca203e5b8eec98fa41b7ac8c"
        },
        "date": 1787074991287,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10122429.1875,
            "unit": "ns",
            "range": "± 880.9385790333495"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5160375.947916667,
            "unit": "ns",
            "range": "± 2019.784003440113"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10131279.098958334,
            "unit": "ns",
            "range": "± 1657.6047066797232"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5167242.795572917,
            "unit": "ns",
            "range": "± 1832.479266270658"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10124634.911458334,
            "unit": "ns",
            "range": "± 98.01583339953402"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5168846.536458333,
            "unit": "ns",
            "range": "± 1095.3438264603842"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10129581.234375,
            "unit": "ns",
            "range": "± 1206.5014420780144"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5165964.661458333,
            "unit": "ns",
            "range": "± 5996.044169971797"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10130884.072916666,
            "unit": "ns",
            "range": "± 522.7122635187956"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5169508.569010417,
            "unit": "ns",
            "range": "± 2599.7279962292696"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10089662.734375,
            "unit": "ns",
            "range": "± 501.6469477194594"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5172205.549479167,
            "unit": "ns",
            "range": "± 4126.500570699255"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 17790.996877034504,
            "unit": "ns",
            "range": "± 337.6992008155704"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21260.211817423504,
            "unit": "ns",
            "range": "± 121.83511223695588"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25088.225880940754,
            "unit": "ns",
            "range": "± 52.11785315118624"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 41689.89823404948,
            "unit": "ns",
            "range": "± 107.94399412692354"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 34960.67918904623,
            "unit": "ns",
            "range": "± 333.164045156871"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 60481.71103922526,
            "unit": "ns",
            "range": "± 118.23948267205515"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1851338.185546875,
            "unit": "ns",
            "range": "± 422.6747150577445"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2076947.1634114583,
            "unit": "ns",
            "range": "± 648.3759295921019"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2488477.65625,
            "unit": "ns",
            "range": "± 6807.746325114859"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3707587.9088541665,
            "unit": "ns",
            "range": "± 10840.87863895242"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3447167.6608072915,
            "unit": "ns",
            "range": "± 2486.3857886894257"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5960988.510416667,
            "unit": "ns",
            "range": "± 4657.053814678163"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 17383807.979166668,
            "unit": "ns",
            "range": "± 76709.91660046265"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20827671.375,
            "unit": "ns",
            "range": "± 5622.207268443234"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26706995.583333332,
            "unit": "ns",
            "range": "± 145363.9088820169"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 37295574.166666664,
            "unit": "ns",
            "range": "± 136600.92573128556"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34542211.08888889,
            "unit": "ns",
            "range": "± 56762.85451127704"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 57988330.92592593,
            "unit": "ns",
            "range": "± 340713.02015391045"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5db1c474483268ca807f19e7583bd9a63aa7a00b",
          "message": "Merge pull request #234 from Chris-Wolfgang/claude/ship-0.5.1-abstractions-0.23.2\n\nbuild: bump Wolfgang.Etl.Abstractions 0.23.1 → 0.23.2 (closes #233 — ready to tag v0.5.1)",
          "timestamp": "2026-08-18T20:48:34-04:00",
          "tree_id": "36b78ed174811f70535f04ab13f21466842efafe",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/5db1c474483268ca807f19e7583bd9a63aa7a00b"
        },
        "date": 1787100829977,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10078002.604166666,
            "unit": "ns",
            "range": "± 3646.17742010588"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5158476.936197917,
            "unit": "ns",
            "range": "± 16477.248964148537"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10078357.65625,
            "unit": "ns",
            "range": "± 7747.013396728561"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5156249.467447917,
            "unit": "ns",
            "range": "± 17875.590048739552"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10072358.578125,
            "unit": "ns",
            "range": "± 1802.303923148503"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5145954.990885417,
            "unit": "ns",
            "range": "± 4740.2092499355595"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10060279.729166666,
            "unit": "ns",
            "range": "± 1937.149391811241"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5147483.803385417,
            "unit": "ns",
            "range": "± 9176.029388222143"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10129252.15625,
            "unit": "ns",
            "range": "± 4426.772646490974"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5153901.1484375,
            "unit": "ns",
            "range": "± 6242.904085731658"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10077376.3828125,
            "unit": "ns",
            "range": "± 2666.1039644704847"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5150654.9296875,
            "unit": "ns",
            "range": "± 18472.5418612197"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18445.529825846355,
            "unit": "ns",
            "range": "± 82.18354404504493"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22400.32261657715,
            "unit": "ns",
            "range": "± 97.52448007177148"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26160.76365152995,
            "unit": "ns",
            "range": "± 90.39806661380744"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37399.302083333336,
            "unit": "ns",
            "range": "± 138.65308374919076"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36003.80735270182,
            "unit": "ns",
            "range": "± 628.4930518238748"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 60404.23038736979,
            "unit": "ns",
            "range": "± 128.20916766113146"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1802303.1360677083,
            "unit": "ns",
            "range": "± 4098.052361284766"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2185435.1497395835,
            "unit": "ns",
            "range": "± 1885.578599234191"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2593220.7161458335,
            "unit": "ns",
            "range": "± 8629.06043031211"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3792737.7369791665,
            "unit": "ns",
            "range": "± 4028.439608181175"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3520504.9264322915,
            "unit": "ns",
            "range": "± 2895.4154415186395"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5491950.911458333,
            "unit": "ns",
            "range": "± 26908.77091082788"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18641509.34375,
            "unit": "ns",
            "range": "± 37524.08082179373"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21664889.697916668,
            "unit": "ns",
            "range": "± 8351.349131063751"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 25991455.604166668,
            "unit": "ns",
            "range": "± 12913.347313466642"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36797003.35714286,
            "unit": "ns",
            "range": "± 172687.41547208562"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36111747.97619047,
            "unit": "ns",
            "range": "± 47186.136956787246"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 58498914.74074074,
            "unit": "ns",
            "range": "± 49816.542933358054"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7c1ffcbed37cc636f13b8f3f2caa3413a7979b52",
          "message": "Merge pull request #235 from Chris-Wolfgang/claude/bump-baseline-to-0.5.1\n\nchore: bump PackageValidationBaselineVersion 0.5.0 → 0.5.1",
          "timestamp": "2026-08-18T21:40:37-04:00",
          "tree_id": "7425e9e058a49b067f12d5d8ab6861c7ab049b99",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/7c1ffcbed37cc636f13b8f3f2caa3413a7979b52"
        },
        "date": 1787103897064,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10121622.65625,
            "unit": "ns",
            "range": "± 1306.2857422592072"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5168562.68359375,
            "unit": "ns",
            "range": "± 4852.927993117586"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10120890.46875,
            "unit": "ns",
            "range": "± 1037.926772634545"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5167808.705729167,
            "unit": "ns",
            "range": "± 1656.0165068376532"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10136140.661458334,
            "unit": "ns",
            "range": "± 23326.833950273576"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5171989.453125,
            "unit": "ns",
            "range": "± 6576.126878516797"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10120524.645833334,
            "unit": "ns",
            "range": "± 2855.2189636102353"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5181710.798177083,
            "unit": "ns",
            "range": "± 12380.191104850639"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10125025.1328125,
            "unit": "ns",
            "range": "± 2075.850203973287"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5157564.795572917,
            "unit": "ns",
            "range": "± 882.4159159110615"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10119752.942708334,
            "unit": "ns",
            "range": "± 1407.0686037807263"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5203362.98046875,
            "unit": "ns",
            "range": "± 35189.62132068628"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18805.680892944336,
            "unit": "ns",
            "range": "± 57.49115382051865"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21410.00596110026,
            "unit": "ns",
            "range": "± 191.9318256085906"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 24763.54930114746,
            "unit": "ns",
            "range": "± 31.02278031146869"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37897.0878499349,
            "unit": "ns",
            "range": "± 125.86353287888687"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35265.47342936198,
            "unit": "ns",
            "range": "± 115.25714228171093"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 57019.93022664388,
            "unit": "ns",
            "range": "± 119.67371389072724"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1774397.1119791667,
            "unit": "ns",
            "range": "± 3446.128005730148"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2070039.7239583333,
            "unit": "ns",
            "range": "± 1056.8441271681656"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2495600.4739583335,
            "unit": "ns",
            "range": "± 10822.739432992334"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3903478.34765625,
            "unit": "ns",
            "range": "± 55915.80783609842"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3232275.2395833335,
            "unit": "ns",
            "range": "± 12842.698614567946"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5880177.6171875,
            "unit": "ns",
            "range": "± 8930.53581775744"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 17750649.3125,
            "unit": "ns",
            "range": "± 24178.228657526277"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20623227.15625,
            "unit": "ns",
            "range": "± 18899.77456511862"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26681868.5,
            "unit": "ns",
            "range": "± 308509.07347308553"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 37254906.0952381,
            "unit": "ns",
            "range": "± 366112.5618194667"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34730761.91111111,
            "unit": "ns",
            "range": "± 61026.16166757656"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 58217288.4074074,
            "unit": "ns",
            "range": "± 51488.478842219054"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c2ed2b0e9e59a2b2593ca4351002f3f72ae7bd5",
          "message": "Merge pull request #241 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-8b0d3a1388\n\nBump the dotnet-dependencies group with 5 updates",
          "timestamp": "2026-09-05T15:04:30-04:00",
          "tree_id": "364df907ec805b969c56ed59ae5542cb700fc935",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/6c2ed2b0e9e59a2b2593ca4351002f3f72ae7bd5"
        },
        "date": 1788635331967,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10101497.5625,
            "unit": "ns",
            "range": "± 6675.621822463638"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5167962.182291667,
            "unit": "ns",
            "range": "± 1175.2256663214087"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10175837.416666666,
            "unit": "ns",
            "range": "± 127280.83990174766"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5169036.600260417,
            "unit": "ns",
            "range": "± 4021.671930761221"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10100776.971354166,
            "unit": "ns",
            "range": "± 868.0495302099912"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5165931.200520833,
            "unit": "ns",
            "range": "± 5482.653134652766"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10083640.166666666,
            "unit": "ns",
            "range": "± 11926.653696124844"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5164381.944010417,
            "unit": "ns",
            "range": "± 2450.3932227057276"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10099212.744791666,
            "unit": "ns",
            "range": "± 5762.260532373773"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5167336.005208333,
            "unit": "ns",
            "range": "± 11580.035245831426"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10072010.643229166,
            "unit": "ns",
            "range": "± 2638.6789757183014"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5159735.286458333,
            "unit": "ns",
            "range": "± 424.05455762508984"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 15597.288116455078,
            "unit": "ns",
            "range": "± 96.84437063914052"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 20892.88553873698,
            "unit": "ns",
            "range": "± 79.23663619743814"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 21679.350728352863,
            "unit": "ns",
            "range": "± 78.40926226281924"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 33650.26439412435,
            "unit": "ns",
            "range": "± 68.20817391671662"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 27342.861755371094,
            "unit": "ns",
            "range": "± 88.57514975899139"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 45694.75120035807,
            "unit": "ns",
            "range": "± 6.771024526164679"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1564524.5634765625,
            "unit": "ns",
            "range": "± 48920.5862764661"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2094356.1770833333,
            "unit": "ns",
            "range": "± 66944.85464674616"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2221062.4108072915,
            "unit": "ns",
            "range": "± 135514.51382752726"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3299768.4635416665,
            "unit": "ns",
            "range": "± 61429.44380191917"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2912964.0696614585,
            "unit": "ns",
            "range": "± 152514.3943431386"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4998860.096354167,
            "unit": "ns",
            "range": "± 155485.5269811912"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 14725103.375,
            "unit": "ns",
            "range": "± 69089.28540020046"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21622089.927083332,
            "unit": "ns",
            "range": "± 373586.63329753024"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 21367432.625,
            "unit": "ns",
            "range": "± 380509.4043389452"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 34126717.11111111,
            "unit": "ns",
            "range": "± 1365003.5126041134"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 33238765.958333332,
            "unit": "ns",
            "range": "± 43050.64417420257"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 46351557.27272727,
            "unit": "ns",
            "range": "± 973110.8885402327"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dab52a34be67f312326117c4a7c1d4c67b60f274",
          "message": "Merge pull request #246 from Chris-Wolfgang/chore/244-guard-polyfills\n\nrefactor(guards): polyfill ThrowIfNull / ThrowIfLessThan as C# 14 static extension members; drop 40 #if guard blocks",
          "timestamp": "2026-09-15T09:20:09-04:00",
          "tree_id": "7cc6dd9de5df5d67d6282a40d2541184014e670e",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/dab52a34be67f312326117c4a7c1d4c67b60f274"
        },
        "date": 1789478741066,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10070831.552083334,
            "unit": "ns",
            "range": "± 11275.5902243109"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5136171.033854167,
            "unit": "ns",
            "range": "± 6056.509867710055"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10122471.744791666,
            "unit": "ns",
            "range": "± 1337.5511272110857"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5139085.747395833,
            "unit": "ns",
            "range": "± 1371.010182779469"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10078589.692708334,
            "unit": "ns",
            "range": "± 7231.987323046576"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5137665.419270833,
            "unit": "ns",
            "range": "± 4241.023305034821"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10065096.380208334,
            "unit": "ns",
            "range": "± 2299.9655176557753"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5147235.588541667,
            "unit": "ns",
            "range": "± 7910.531864732921"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10067202.380208334,
            "unit": "ns",
            "range": "± 3932.899309987894"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5141187.96875,
            "unit": "ns",
            "range": "± 8396.49492755283"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10074335.328125,
            "unit": "ns",
            "range": "± 1952.3569237875865"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5136580.380208333,
            "unit": "ns",
            "range": "± 2105.90375957987"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18845.61194864909,
            "unit": "ns",
            "range": "± 93.22110777180339"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 23013.375935872395,
            "unit": "ns",
            "range": "± 101.74550984745913"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26259.546641031902,
            "unit": "ns",
            "range": "± 310.2079346062966"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 38526.48262532552,
            "unit": "ns",
            "range": "± 120.1670382985187"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 50015.7331644694,
            "unit": "ns",
            "range": "± 60.058587163299364"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 59906.31325276693,
            "unit": "ns",
            "range": "± 132.11779086076507"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1811842.0755208333,
            "unit": "ns",
            "range": "± 484.92407354421164"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2195405.9583333335,
            "unit": "ns",
            "range": "± 1272.222402037303"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2573591.390625,
            "unit": "ns",
            "range": "± 3374.989433009807"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3758956.2877604165,
            "unit": "ns",
            "range": "± 1003.605011743849"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3858779.0208333335,
            "unit": "ns",
            "range": "± 3862.3061421938105"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 6114651.5,
            "unit": "ns",
            "range": "± 26501.300914641834"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18683457.104166668,
            "unit": "ns",
            "range": "± 30622.70065922318"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22209871.739583332,
            "unit": "ns",
            "range": "± 240301.46039778236"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26263854.177083332,
            "unit": "ns",
            "range": "± 15847.23546108641"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 38955918.20512821,
            "unit": "ns",
            "range": "± 252056.4997856953"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 37549001.28571428,
            "unit": "ns",
            "range": "± 42764.40648632313"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 58847290,
            "unit": "ns",
            "range": "± 74647.66891260802"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64ce6413fcaed6506fb248037ca2739f1de29a04",
          "message": "Merge pull request #248 from Chris-Wolfgang/release/0.5.2\n\nRelease v0.5.2 — guard polyfills, Abstractions 0.23.4",
          "timestamp": "2026-09-15T11:28:00-04:00",
          "tree_id": "4bb266a868978ec256a2a6c8929c82e68de7d653",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/64ce6413fcaed6506fb248037ca2739f1de29a04"
        },
        "date": 1789486355795,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10129855.619791666,
            "unit": "ns",
            "range": "± 234.89310252246702"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5159019.514322917,
            "unit": "ns",
            "range": "± 4401.4575027782585"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10119037.088541666,
            "unit": "ns",
            "range": "± 2021.4945616490518"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5167561.942708333,
            "unit": "ns",
            "range": "± 4132.713918013846"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10092173.822916666,
            "unit": "ns",
            "range": "± 426.7745313038976"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5166950.979166667,
            "unit": "ns",
            "range": "± 2544.235344951182"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10122396.901041666,
            "unit": "ns",
            "range": "± 878.8181172941903"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5157362.51953125,
            "unit": "ns",
            "range": "± 983.2691931578955"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10124335.796875,
            "unit": "ns",
            "range": "± 1259.0379018252079"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5160309.671875,
            "unit": "ns",
            "range": "± 4849.958400750843"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10120337.458333334,
            "unit": "ns",
            "range": "± 1520.2733665259345"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5157693.4375,
            "unit": "ns",
            "range": "± 5176.178569838276"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 17341.005777994793,
            "unit": "ns",
            "range": "± 88.84551817170525"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21243.263697306316,
            "unit": "ns",
            "range": "± 122.6930113898222"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25265.313924153645,
            "unit": "ns",
            "range": "± 69.9454297960461"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 39787.23778279623,
            "unit": "ns",
            "range": "± 133.4026996472634"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35162.30248006185,
            "unit": "ns",
            "range": "± 200.69379712532975"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 56700.98215738932,
            "unit": "ns",
            "range": "± 254.0499688674464"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1775789.5930989583,
            "unit": "ns",
            "range": "± 2727.094344672423"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2095594.2643229167,
            "unit": "ns",
            "range": "± 1649.9252620085028"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2452657.7721354165,
            "unit": "ns",
            "range": "± 40532.288383958796"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 4116581.5390625,
            "unit": "ns",
            "range": "± 10948.468823943702"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3211856.8235677085,
            "unit": "ns",
            "range": "± 4980.515690839351"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5589458.546875,
            "unit": "ns",
            "range": "± 1743.1834866214701"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18452812.072916668,
            "unit": "ns",
            "range": "± 12069.432216295969"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20913881.072916668,
            "unit": "ns",
            "range": "± 34632.44961412259"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26644660.84375,
            "unit": "ns",
            "range": "± 35603.85022152351"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 37336915.88095238,
            "unit": "ns",
            "range": "± 32637.12240578461"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34962534.57777778,
            "unit": "ns",
            "range": "± 505412.9883985791"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 57810276.07407408,
            "unit": "ns",
            "range": "± 51123.33739737896"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "460bae48056823d82e09e7a78f82fc5d50cb6614",
          "message": "Merge pull request #250 from Chris-Wolfgang/chore/baseline-0.5.2\n\nchore(pack): advance PackageValidation baseline to 0.5.2",
          "timestamp": "2026-09-15T12:55:46-04:00",
          "tree_id": "5abfd4acdfee85fd4e07eadd6818e697d7ff518e",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/460bae48056823d82e09e7a78f82fc5d50cb6614"
        },
        "date": 1789491655786,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10077553.854166666,
            "unit": "ns",
            "range": "± 4192.456665509046"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5137733.846354167,
            "unit": "ns",
            "range": "± 1043.1736136678146"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10073094.333333334,
            "unit": "ns",
            "range": "± 458.5379430836622"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5142451.111979167,
            "unit": "ns",
            "range": "± 2801.226766282678"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10069750.526041666,
            "unit": "ns",
            "range": "± 1588.9313470899158"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5136721.052083333,
            "unit": "ns",
            "range": "± 1311.6340823193384"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10072360.026041666,
            "unit": "ns",
            "range": "± 3702.1312549912304"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5146992.703125,
            "unit": "ns",
            "range": "± 10805.895387390625"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10083023.4296875,
            "unit": "ns",
            "range": "± 2630.008779811346"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5162669.236979167,
            "unit": "ns",
            "range": "± 36690.815198917015"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10073102.276041666,
            "unit": "ns",
            "range": "± 1606.7340028278168"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5159783.6875,
            "unit": "ns",
            "range": "± 29979.813386288726"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18756.935368855793,
            "unit": "ns",
            "range": "± 47.57208673741671"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22254.020177205402,
            "unit": "ns",
            "range": "± 80.12451720129664"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25866.665110270184,
            "unit": "ns",
            "range": "± 63.79389525305585"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 38909.106770833336,
            "unit": "ns",
            "range": "± 123.24618712031038"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35704.652893066406,
            "unit": "ns",
            "range": "± 83.98335799943258"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 59512.26077270508,
            "unit": "ns",
            "range": "± 180.84131494173542"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1798566.359375,
            "unit": "ns",
            "range": "± 50007.13956345783"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2218168.68359375,
            "unit": "ns",
            "range": "± 15894.046297312427"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2565947.6380208335,
            "unit": "ns",
            "range": "± 2460.6483924219533"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 4056217.2864583335,
            "unit": "ns",
            "range": "± 6355.908139987227"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3510312.66015625,
            "unit": "ns",
            "range": "± 9359.987933259505"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5420853.84375,
            "unit": "ns",
            "range": "± 5594.092616869667"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18435745.395833332,
            "unit": "ns",
            "range": "± 54810.50841382843"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22154196.302083332,
            "unit": "ns",
            "range": "± 24770.313506125265"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26704107.197916668,
            "unit": "ns",
            "range": "± 389091.6361889694"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 37593796.14285714,
            "unit": "ns",
            "range": "± 199374.33005168076"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36269834.833333336,
            "unit": "ns",
            "range": "± 54266.4494263148"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 59299210.77777778,
            "unit": "ns",
            "range": "± 143475.90294003006"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b53eb6086219bade6da3ad9e77837f9e0938b148",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#257)\n\nRan repo-template's scripts/pin-actions.ps1 -PinTags: tag references become\nSHA pins and major-only comments (# v7) become the exact tag on the pinned\ncommit (# v7.0.1), so zizmor's ref-version-mismatch stops firing when the\nmajor tag moves on. Only the ref/comment text changed. Dependabot keeps the\nprecision it finds, so this stays converted.\n\n55 already exact, 43 line(s) rewritten, 0 tag reference(s), 0 pinned SHA(s) with no tag\n\nRefs Chris-Wolfgang/repo-template#447\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T19:07:58-04:00",
          "tree_id": "20e8935894f4b69cea43688c2aa043b64c0fea46",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/b53eb6086219bade6da3ad9e77837f9e0938b148"
        },
        "date": 1789600394928,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10119951.911458334,
            "unit": "ns",
            "range": "± 1216.9670347849424"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5178212.809895833,
            "unit": "ns",
            "range": "± 75998.37064083858"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10121168.3984375,
            "unit": "ns",
            "range": "± 6144.935754346731"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5143207.403645833,
            "unit": "ns",
            "range": "± 1441.500898237651"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10073459.791666666,
            "unit": "ns",
            "range": "± 2502.959336372548"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5148459.223958333,
            "unit": "ns",
            "range": "± 6400.4450213269265"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10069896.411458334,
            "unit": "ns",
            "range": "± 983.987287775231"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5139334.559895833,
            "unit": "ns",
            "range": "± 5826.235620551653"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10061938.03125,
            "unit": "ns",
            "range": "± 1943.8232696324153"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5152323.305989583,
            "unit": "ns",
            "range": "± 13393.577366373282"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10062336.546875,
            "unit": "ns",
            "range": "± 5269.849168759444"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5134715.584635417,
            "unit": "ns",
            "range": "± 10244.402876830634"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18887.16428120931,
            "unit": "ns",
            "range": "± 38.13001660519197"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22469.954335530598,
            "unit": "ns",
            "range": "± 101.06006743870249"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25843.22137451172,
            "unit": "ns",
            "range": "± 32.18002248369671"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37219.416524251305,
            "unit": "ns",
            "range": "± 324.84682543987253"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 37416.88759358724,
            "unit": "ns",
            "range": "± 1552.6161516017592"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 61730.902506510414,
            "unit": "ns",
            "range": "± 287.1301633973605"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1826587.6048177083,
            "unit": "ns",
            "range": "± 2480.3626964350897"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2186794.1484375,
            "unit": "ns",
            "range": "± 3247.485978843486"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2593022.5078125,
            "unit": "ns",
            "range": "± 951.4216789930397"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3856323.31640625,
            "unit": "ns",
            "range": "± 3327.397294241123"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3525208.0716145835,
            "unit": "ns",
            "range": "± 13824.338788673975"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5797793.8125,
            "unit": "ns",
            "range": "± 19845.753792012565"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18421000.802083332,
            "unit": "ns",
            "range": "± 8546.941351109757"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22009723.4375,
            "unit": "ns",
            "range": "± 24367.773362887285"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 25847582.635416668,
            "unit": "ns",
            "range": "± 128483.42106255889"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36940930.35714286,
            "unit": "ns",
            "range": "± 302437.09068839805"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36649627.952380955,
            "unit": "ns",
            "range": "± 41613.46472881762"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 54889900.56666666,
            "unit": "ns",
            "range": "± 707938.4448705"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3c1b2fe9bfee079354c1fd68451ee443fbb10df9",
          "message": "Release v0.6.0 — Abstractions 0.24.0 family bump (#258)\n\n* chore(deps): Wolfgang.Etl.Abstractions 0.23.4 -> 0.24.0 (family bump; no stages here) (#256)\n\nThe 0.24.0 family ships ADR-0009's per-stage-kind options base records and\nremoves ISupportDryRun. This package has no extractor or loader stage, so\nnothing changes in source; it moves with the family so the fleet releases\non one Abstractions version. The examples' TestKit reference moves too.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\n\n* release: v0.6.0\n\nAbstractions 0.24.0 family bump MINOR bump from v0.5.2.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T21:34:19-04:00",
          "tree_id": "fd3c3e087f6ca8188f59cac3059ee35fa64a9e33",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/3c1b2fe9bfee079354c1fd68451ee443fbb10df9"
        },
        "date": 1789609174795,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10125265.552083334,
            "unit": "ns",
            "range": "± 844.5943677751313"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5166564.158854167,
            "unit": "ns",
            "range": "± 2901.856144703599"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10121178.427083334,
            "unit": "ns",
            "range": "± 653.6278163810084"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5164381.901041667,
            "unit": "ns",
            "range": "± 2346.843776661855"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10120677.578125,
            "unit": "ns",
            "range": "± 811.5831174279937"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5171982.677083333,
            "unit": "ns",
            "range": "± 7138.032218402217"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10124091.598958334,
            "unit": "ns",
            "range": "± 1034.870668782709"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5165722.567708333,
            "unit": "ns",
            "range": "± 327.06861072101964"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10122248.229166666,
            "unit": "ns",
            "range": "± 1113.0381756930578"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5159110.9453125,
            "unit": "ns",
            "range": "± 1232.3198874946172"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10123845.057291666,
            "unit": "ns",
            "range": "± 1455.32152044302"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5159467.135416667,
            "unit": "ns",
            "range": "± 1847.3848487960922"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 17421.3774210612,
            "unit": "ns",
            "range": "± 54.71788451928298"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21298.68980916341,
            "unit": "ns",
            "range": "± 90.79480637409463"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 24729.653289794922,
            "unit": "ns",
            "range": "± 59.103257416122084"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 41625.852518717445,
            "unit": "ns",
            "range": "± 160.55989478443723"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35389.35801188151,
            "unit": "ns",
            "range": "± 187.05431088538964"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 59342.94002278646,
            "unit": "ns",
            "range": "± 168.33817249258448"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1866937.2916666667,
            "unit": "ns",
            "range": "± 1562.9922512596183"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2079953.9934895833,
            "unit": "ns",
            "range": "± 3476.3136136888725"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2486959.9947916665,
            "unit": "ns",
            "range": "± 11977.598519458732"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3764471.2434895835,
            "unit": "ns",
            "range": "± 3510.783314041825"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3198151.2864583335,
            "unit": "ns",
            "range": "± 5487.730894527162"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 6567143.1640625,
            "unit": "ns",
            "range": "± 24119.998894124932"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18542598.239583332,
            "unit": "ns",
            "range": "± 104827.16485262485"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21157664.520833332,
            "unit": "ns",
            "range": "± 23097.43604265344"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26621019.572916668,
            "unit": "ns",
            "range": "± 96197.11337805234"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 37133866.95238095,
            "unit": "ns",
            "range": "± 161165.45024509705"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34792225.800000004,
            "unit": "ns",
            "range": "± 104627.55845661167"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 58226080.81481481,
            "unit": "ns",
            "range": "± 225089.96629357102"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94cee994502d4c62deb378362816547501a75568",
          "message": "chore(pack): advance PackageValidation baseline to 0.6.0 (#259)\n\nv0.6.0 is published and indexed on nuget.org.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-17T13:57:59-04:00",
          "tree_id": "d0da7641ee0bd8eebd02297e5139224377d8b307",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/94cee994502d4c62deb378362816547501a75568"
        },
        "date": 1789668141290,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10069260.786458334,
            "unit": "ns",
            "range": "± 2846.232371741381"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5142535.700520833,
            "unit": "ns",
            "range": "± 4547.649586086514"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10108526.651041666,
            "unit": "ns",
            "range": "± 1371.4139434113038"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5134200.7421875,
            "unit": "ns",
            "range": "± 1748.0381960852985"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10065918.140625,
            "unit": "ns",
            "range": "± 650.8889937445051"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5133479.958333333,
            "unit": "ns",
            "range": "± 1243.4960884755676"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10060888.958333334,
            "unit": "ns",
            "range": "± 862.7959073090639"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5139228.505208333,
            "unit": "ns",
            "range": "± 7130.061741040579"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10061515.317708334,
            "unit": "ns",
            "range": "± 926.8609885379617"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5136239.463541667,
            "unit": "ns",
            "range": "± 5548.460085192639"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10063403.026041666,
            "unit": "ns",
            "range": "± 1446.9235433552649"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5160693.919270833,
            "unit": "ns",
            "range": "± 39596.02327017854"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18946.30903116862,
            "unit": "ns",
            "range": "± 112.9699618579459"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22310.312052408855,
            "unit": "ns",
            "range": "± 80.41301484307874"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25931.299204508465,
            "unit": "ns",
            "range": "± 57.07792143740981"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37110.55411783854,
            "unit": "ns",
            "range": "± 103.56922827238111"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35946.791259765625,
            "unit": "ns",
            "range": "± 65.50647179156276"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 59542.70440673828,
            "unit": "ns",
            "range": "± 92.37666961580364"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1842387.0768229167,
            "unit": "ns",
            "range": "± 2800.56051300409"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2167793.2526041665,
            "unit": "ns",
            "range": "± 3211.1480351359282"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2603566.6783854165,
            "unit": "ns",
            "range": "± 9320.164982190357"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3813507.7760416665,
            "unit": "ns",
            "range": "± 1397.6367037128744"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3560449.55859375,
            "unit": "ns",
            "range": "± 3502.897394982442"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5584836.958333333,
            "unit": "ns",
            "range": "± 5512.701054925781"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 17784178.291666668,
            "unit": "ns",
            "range": "± 8456.923763423942"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22393304.104166668,
            "unit": "ns",
            "range": "± 72832.87205496388"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26245093.9375,
            "unit": "ns",
            "range": "± 9516.766793001854"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 38195232.85714286,
            "unit": "ns",
            "range": "± 30723.109661132938"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36512676.21428571,
            "unit": "ns",
            "range": "± 52524.38268930514"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 55693581.333333336,
            "unit": "ns",
            "range": "± 62287.627849703524"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "189d2441e68f15c17fc42d50f91727c2df41d02b",
          "message": "build: adopt Wolfgang.Etl.Abstractions / TestKit / TestKit.Xunit 0.25.0 (#277)\n\nNo code change needed: the transformers configure through their records and no test assigned the base setters. Verified: Release build 0 errors; suites green on net462 / netcoreapp3.1 / net5.0 / net10.0.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-18T21:26:11-04:00",
          "tree_id": "e08b83d51a95fedbc17c292ec84b693293d1828d",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/189d2441e68f15c17fc42d50f91727c2df41d02b"
        },
        "date": 1789781432570,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10078944.291666666,
            "unit": "ns",
            "range": "± 2413.745856677595"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5142606.6015625,
            "unit": "ns",
            "range": "± 2869.190674586865"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10068466.848958334,
            "unit": "ns",
            "range": "± 4504.808966785364"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5151332.661458333,
            "unit": "ns",
            "range": "± 3327.643793724901"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10081311.135416666,
            "unit": "ns",
            "range": "± 209.3833897184157"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5150645.372395833,
            "unit": "ns",
            "range": "± 6137.933859810087"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10098080.28125,
            "unit": "ns",
            "range": "± 28733.212374959425"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5146454.01171875,
            "unit": "ns",
            "range": "± 937.2121144246463"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10079801.322916666,
            "unit": "ns",
            "range": "± 990.3906753290066"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5142052.052083333,
            "unit": "ns",
            "range": "± 1167.9387836439378"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10183758.270833334,
            "unit": "ns",
            "range": "± 89412.91007486416"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5153266.626302083,
            "unit": "ns",
            "range": "± 16001.954463292415"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19088.014221191406,
            "unit": "ns",
            "range": "± 99.85854067079994"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22399.238688151043,
            "unit": "ns",
            "range": "± 101.6172279166718"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26007.630177815754,
            "unit": "ns",
            "range": "± 56.156533667625396"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37068.974782307945,
            "unit": "ns",
            "range": "± 106.47139783192367"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35555.998179117836,
            "unit": "ns",
            "range": "± 143.88749444532044"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 59931.89182535807,
            "unit": "ns",
            "range": "± 34.590875245256534"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1834804.7825520833,
            "unit": "ns",
            "range": "± 3684.8695561991553"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2166026.4498697915,
            "unit": "ns",
            "range": "± 2905.533367117904"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2597319.80078125,
            "unit": "ns",
            "range": "± 512.8158252559437"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3766467.91796875,
            "unit": "ns",
            "range": "± 9424.809305731435"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3541439.7955729165,
            "unit": "ns",
            "range": "± 3035.7042638946177"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5911766.315104167,
            "unit": "ns",
            "range": "± 8401.352501750114"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18694655.979166668,
            "unit": "ns",
            "range": "± 33332.86781245899"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22179483.875,
            "unit": "ns",
            "range": "± 60149.039888763305"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 25965848.052083332,
            "unit": "ns",
            "range": "± 54762.908680892135"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36675940.80952381,
            "unit": "ns",
            "range": "± 42757.41205623322"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36600951.78571428,
            "unit": "ns",
            "range": "± 263878.79964440095"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 59515193.55555556,
            "unit": "ns",
            "range": "± 147075.56453909777"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "406aa9d17340dc304bf1017cdac2aac6724277fe",
          "message": "chore: resolve the open InspectCode code-scanning alert (#280)\n\nThe CallerArgumentExpressionAttribute polyfill has to live in System.Runtime.CompilerServices for the compiler to recognise it; CheckNamespace is disabled once at the declaration with that reason (same treatment as ETL-Abstractions).\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T14:51:05-04:00",
          "tree_id": "9a1043239777a984ff21f0cf724bb50049ca613c",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/406aa9d17340dc304bf1017cdac2aac6724277fe"
        },
        "date": 1789844128832,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10077822.598958334,
            "unit": "ns",
            "range": "± 852.936258645304"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5146318.169270833,
            "unit": "ns",
            "range": "± 19217.650317824486"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10069860.770833334,
            "unit": "ns",
            "range": "± 13218.584108651112"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5138062.859375,
            "unit": "ns",
            "range": "± 2897.6440984933265"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10128112.104166666,
            "unit": "ns",
            "range": "± 88740.57331695936"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5146598.239583333,
            "unit": "ns",
            "range": "± 2310.428274776466"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10081895.645833334,
            "unit": "ns",
            "range": "± 10278.233080871918"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5147311.108072917,
            "unit": "ns",
            "range": "± 2655.1540411660017"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10076487.440104166,
            "unit": "ns",
            "range": "± 2212.358256865738"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5141737.505208333,
            "unit": "ns",
            "range": "± 4387.309232800848"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10096820.911458334,
            "unit": "ns",
            "range": "± 46758.117454170366"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5166995.567708333,
            "unit": "ns",
            "range": "± 15796.893425713191"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19168.765736897785,
            "unit": "ns",
            "range": "± 23.137978093306465"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 32150.09210205078,
            "unit": "ns",
            "range": "± 67.64276583479231"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26531.0621287028,
            "unit": "ns",
            "range": "± 293.1110750620738"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37511.234049479164,
            "unit": "ns",
            "range": "± 148.53593521577696"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35944.6807047526,
            "unit": "ns",
            "range": "± 164.8407873499924"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 60593.4678141276,
            "unit": "ns",
            "range": "± 240.33156947303792"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1852028.6087239583,
            "unit": "ns",
            "range": "± 18404.74023994596"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2180051.4140625,
            "unit": "ns",
            "range": "± 4123.564146641727"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2557498.60546875,
            "unit": "ns",
            "range": "± 4854.618722458536"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3742529,
            "unit": "ns",
            "range": "± 19528.155959633692"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3532194.6634114585,
            "unit": "ns",
            "range": "± 9127.491612754555"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5610343.643229167,
            "unit": "ns",
            "range": "± 16510.277928934745"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18399319.34375,
            "unit": "ns",
            "range": "± 93460.2006012912"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21722435.6875,
            "unit": "ns",
            "range": "± 36035.68450358063"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26387894.5,
            "unit": "ns",
            "range": "± 42283.64892266092"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 37006725.92857143,
            "unit": "ns",
            "range": "± 87250.16494727488"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36022584.761904754,
            "unit": "ns",
            "range": "± 116296.05121365712"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 54435993,
            "unit": "ns",
            "range": "± 523091.7715489223"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1abc2f7ef693ca8cddf36f5cef5a50710631a301",
          "message": "test(stryker): kill the surviving mutants instead of lowering the break threshold (#290)\n\nThe first Stryker run scored 73.17 % against break 75. Of the 66 survivors:\n\n- 38 were ConfigureAwait(false) -> true, unobservable without a synchronization\n  context; ignored via ignore-methods like IAsyncEnumerable-Extensions does.\n- 14 were operator-extension delegate guards that the wired transformer's\n  constructor repeats under the same parameter name (equivalent mutants);\n  removed as dead code. Same for the two Then() guards on 'first'.\n- TakeTransformer's count <= 0 path moves into TakeAsync so the existing\n  'does not enumerate the source' test observes it.\n- Throttle: negative-interval test now asserts ParamName/ActualValue/message;\n  the fixed-clock test uses a non-zero reading so '-' vs '+' is observable.\n- PassThrough: a source that ignores the token proves the per-item check.\n- Chain: a lazily-guarded inner transformer proves the chain's guard is eager.\n\nLocal Stryker 4.16: 96.28 %; the 7 remaining survivors are equivalent\n(BoundedChannelOptions hints, pre-allocation cancellation guards, > vs >=\nunder a monotonic clock).\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-21T13:43:46-04:00",
          "tree_id": "925bb326f0c2e786413578026b68119c3ddd5792",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/1abc2f7ef693ca8cddf36f5cef5a50710631a301"
        },
        "date": 1790012871077,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10086812.216145834,
            "unit": "ns",
            "range": "± 2390.0608043560064"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5131597.350260417,
            "unit": "ns",
            "range": "± 8154.196304523273"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10102959.572916666,
            "unit": "ns",
            "range": "± 11115.54062706651"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5134514.376302083,
            "unit": "ns",
            "range": "± 3412.719882966239"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10075378.7578125,
            "unit": "ns",
            "range": "± 3649.771359390897"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5131322.0546875,
            "unit": "ns",
            "range": "± 8904.522783720548"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10223968.927083334,
            "unit": "ns",
            "range": "± 240849.89502328038"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5137222.678385417,
            "unit": "ns",
            "range": "± 2743.07017961157"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10261083.640625,
            "unit": "ns",
            "range": "± 150061.63604836745"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5132667.069010417,
            "unit": "ns",
            "range": "± 6934.482829231541"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10107525.505208334,
            "unit": "ns",
            "range": "± 48938.165420739264"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5143910.83984375,
            "unit": "ns",
            "range": "± 9118.577126548043"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 11957.927113850912,
            "unit": "ns",
            "range": "± 216.84662054305593"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 18468.648366292316,
            "unit": "ns",
            "range": "± 99.39390117081595"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 17137.416783650715,
            "unit": "ns",
            "range": "± 537.6241314095117"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 29101.31965128581,
            "unit": "ns",
            "range": "± 97.55070102810274"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 27424.287404378254,
            "unit": "ns",
            "range": "± 1046.492705873493"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 40803.03944905599,
            "unit": "ns",
            "range": "± 139.73659016918774"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1245875.7903645833,
            "unit": "ns",
            "range": "± 44115.17302925955"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1723655.6689453125,
            "unit": "ns",
            "range": "± 11939.328337131947"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 1708513.0504557292,
            "unit": "ns",
            "range": "± 33034.46007148626"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2967538.822265625,
            "unit": "ns",
            "range": "± 14742.72438264105"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2298146.6920572915,
            "unit": "ns",
            "range": "± 9031.700667649326"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4303930.212239583,
            "unit": "ns",
            "range": "± 10992.206277284216"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 12738035.208333334,
            "unit": "ns",
            "range": "± 255634.13406796785"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18505383.197916668,
            "unit": "ns",
            "range": "± 56620.486389389385"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 17824966.333333332,
            "unit": "ns",
            "range": "± 346785.73432128417"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 30435615.385416668,
            "unit": "ns",
            "range": "± 684217.481996035"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 22933635.416666668,
            "unit": "ns",
            "range": "± 30583.096716612417"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 43006991.52777778,
            "unit": "ns",
            "range": "± 341517.99026650714"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a0aa58f31582bc72b2a90402ebb46ad88e4cf99",
          "message": "build: adopt Wolfgang.Etl.Abstractions / ErrorPolicies / TestKit / TestKit.Xunit 0.26.0 (#300)\n\nDependency bump only: 0.26.0 declares IsTrimmable / IsAotCompatible on net8.0+\nand carries no public API change from 0.25.0, so no source changes are needed.\nRelease build and net10.0 test pass verified locally.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T10:12:47-04:00",
          "tree_id": "470f9b089740d623530468cd52d0c4425c4f5156",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/6a0aa58f31582bc72b2a90402ebb46ad88e4cf99"
        },
        "date": 1790087782120,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10124373.057291666,
            "unit": "ns",
            "range": "± 2392.8424561807055"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5160676.559895833,
            "unit": "ns",
            "range": "± 1386.4634670246023"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10124693.541666666,
            "unit": "ns",
            "range": "± 590.9932611708437"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5159583.658854167,
            "unit": "ns",
            "range": "± 914.4988467162466"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10124162.046875,
            "unit": "ns",
            "range": "± 708.6837814910382"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5168513.270833333,
            "unit": "ns",
            "range": "± 288.59276257924154"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10124884.697916666,
            "unit": "ns",
            "range": "± 2760.2866460288947"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5169895.149739583,
            "unit": "ns",
            "range": "± 508.49024810492284"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10129792.25,
            "unit": "ns",
            "range": "± 387.7209233511868"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5162458.502604167,
            "unit": "ns",
            "range": "± 1850.9269925061137"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10124925.098958334,
            "unit": "ns",
            "range": "± 420.68517990201735"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5167805.760416667,
            "unit": "ns",
            "range": "± 1607.3844489365147"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18752.762873331707,
            "unit": "ns",
            "range": "± 51.870823720796565"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21280.03094482422,
            "unit": "ns",
            "range": "± 97.21293231105672"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 24870.0011138916,
            "unit": "ns",
            "range": "± 52.789899410351566"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37635.52001953125,
            "unit": "ns",
            "range": "± 166.3201937150596"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35247.57021077474,
            "unit": "ns",
            "range": "± 308.93827521187836"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 59415.84517415365,
            "unit": "ns",
            "range": "± 112.56361303199708"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 2150065.1888020835,
            "unit": "ns",
            "range": "± 1870.0214207869021"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2098931.1822916665,
            "unit": "ns",
            "range": "± 2571.7128427671078"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2479361.3841145835,
            "unit": "ns",
            "range": "± 1073.9713108651845"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3774660.49609375,
            "unit": "ns",
            "range": "± 776.2998912166001"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3230135.7981770835,
            "unit": "ns",
            "range": "± 17983.811990580012"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5787859.520833333,
            "unit": "ns",
            "range": "± 1909.276331015142"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18493782.916666668,
            "unit": "ns",
            "range": "± 46226.880418168366"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20594725.760416668,
            "unit": "ns",
            "range": "± 49778.4830048878"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26745657.854166668,
            "unit": "ns",
            "range": "± 48772.10359614098"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 37308331.88095239,
            "unit": "ns",
            "range": "± 65149.16353204518"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 34840347.24444445,
            "unit": "ns",
            "range": "± 53536.217076393674"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 59422250.518518515,
            "unit": "ns",
            "range": "± 105934.45473267954"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "8f1d0915f5b40b11757950142dffeca36ec0a6e9",
          "message": "build(deps): bump the github-actions group across 1 directory with 4 updates (#301)\n\nBumps the github-actions group with 4 updates in the / directory: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/v1.22.1...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\nUpdates `github/codeql-action/init` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/analyze` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\n---\nupdated-dependencies:\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-09-22T11:11:20-04:00",
          "tree_id": "17c8ad2ccf7fb682b15890d8def4452a3ba24b59",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/8f1d0915f5b40b11757950142dffeca36ec0a6e9"
        },
        "date": 1790091363613,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10052423.075520834,
            "unit": "ns",
            "range": "± 2276.8548431746854"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5143919.6171875,
            "unit": "ns",
            "range": "± 6711.630715510885"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10051590.4140625,
            "unit": "ns",
            "range": "± 3540.993953532691"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5154123.575520833,
            "unit": "ns",
            "range": "± 12244.891795742291"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10056401.645833334,
            "unit": "ns",
            "range": "± 6926.64258163323"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5150116.731770833,
            "unit": "ns",
            "range": "± 4286.115963948809"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10049428.822916666,
            "unit": "ns",
            "range": "± 757.4410440027486"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5155157.954427083,
            "unit": "ns",
            "range": "± 6758.476039029622"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10065481.736979166,
            "unit": "ns",
            "range": "± 1557.7995042660452"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5149769.549479167,
            "unit": "ns",
            "range": "± 3799.472718290271"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10056158.390625,
            "unit": "ns",
            "range": "± 816.7180760651036"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5143358.255208333,
            "unit": "ns",
            "range": "± 3342.9942462798217"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 28111.922434488934,
            "unit": "ns",
            "range": "± 19.36805538771372"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 29559.28431193034,
            "unit": "ns",
            "range": "± 26.477725652961073"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 28887.933888753254,
            "unit": "ns",
            "range": "± 33.979526573373334"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 48766.37939453125,
            "unit": "ns",
            "range": "± 58.52922307334833"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 38516.71659342448,
            "unit": "ns",
            "range": "± 184.62127242171718"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 69169.55952962239,
            "unit": "ns",
            "range": "± 184.56348471601413"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 2028821.3515625,
            "unit": "ns",
            "range": "± 587.0589771049305"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2891268.4322916665,
            "unit": "ns",
            "range": "± 1737.3467117525395"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2804659.0768229165,
            "unit": "ns",
            "range": "± 6383.588411674416"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 4697303.033854167,
            "unit": "ns",
            "range": "± 5662.432627405648"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3771951.2298177085,
            "unit": "ns",
            "range": "± 3979.605029514652"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 6594976.223958333,
            "unit": "ns",
            "range": "± 4428.23952995037"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20244165.53125,
            "unit": "ns",
            "range": "± 109157.54525216082"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 29306452.25,
            "unit": "ns",
            "range": "± 231491.78880142677"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 28877653.260416668,
            "unit": "ns",
            "range": "± 102980.02425346136"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 47121275.96969697,
            "unit": "ns",
            "range": "± 144821.05309064814"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 37574514.428571425,
            "unit": "ns",
            "range": "± 61452.751612688764"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 71810249.95833333,
            "unit": "ns",
            "range": "± 423752.04117667186"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "053d967718c6de8a6429474c3ccf729b9b77da5f",
          "message": "docs(changelog): take the template's fragment README (repo-template#630) (#310)\n\nTwo additions: a label added after the fragment check ran does not reach a re-run (the re-run replays the original payload - push a commit instead), and the list of src/ files that never need a fragment (nested .editorconfig, globalconfig/ruleset/DotSettings, PublicAPI baselines) - the rule this repository's changelog.ps1 already implements.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T19:06:44-04:00",
          "tree_id": "448c68e59d85b46f4fdf5b96109d3ef34344e55e",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/053d967718c6de8a6429474c3ccf729b9b77da5f"
        },
        "date": 1790118664486,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10098836.166666666,
            "unit": "ns",
            "range": "± 66270.91841369863"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5172207.6484375,
            "unit": "ns",
            "range": "± 24630.858101926115"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10076977.645833334,
            "unit": "ns",
            "range": "± 2133.563336778234"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5138054.744791667,
            "unit": "ns",
            "range": "± 1251.6915735305547"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10074783.765625,
            "unit": "ns",
            "range": "± 337.9387798055801"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5143350.971354167,
            "unit": "ns",
            "range": "± 12352.111821138718"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10077327.796875,
            "unit": "ns",
            "range": "± 221.37570746904882"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5189805.036458333,
            "unit": "ns",
            "range": "± 29316.82829619729"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10066692.611979166,
            "unit": "ns",
            "range": "± 4658.92501574424"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5135504.4140625,
            "unit": "ns",
            "range": "± 940.1103933564277"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10088974.338541666,
            "unit": "ns",
            "range": "± 11115.415032822122"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5152204.138020833,
            "unit": "ns",
            "range": "± 16137.961734855111"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18665.07684834798,
            "unit": "ns",
            "range": "± 269.7738311386298"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22624.94016011556,
            "unit": "ns",
            "range": "± 182.5906678456297"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26253.130645751953,
            "unit": "ns",
            "range": "± 264.551529076367"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 38221.28253173828,
            "unit": "ns",
            "range": "± 181.2649778"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35646.51208496094,
            "unit": "ns",
            "range": "± 82.58955265056201"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 57694.58223470052,
            "unit": "ns",
            "range": "± 789.3830201999064"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1833791.0393880208,
            "unit": "ns",
            "range": "± 2818.576266538334"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2202847.16796875,
            "unit": "ns",
            "range": "± 32886.207232000226"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2589742.72265625,
            "unit": "ns",
            "range": "± 7341.945342443155"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3836227.6223958335,
            "unit": "ns",
            "range": "± 29731.43002723072"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3521229.6028645835,
            "unit": "ns",
            "range": "± 3952.451264950097"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5598314.372395833,
            "unit": "ns",
            "range": "± 9589.771432219473"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18481665.822916668,
            "unit": "ns",
            "range": "± 311376.1989871432"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21767049.302083332,
            "unit": "ns",
            "range": "± 31123.542767567807"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26172335.260416668,
            "unit": "ns",
            "range": "± 13696.79148051386"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36964893.11904762,
            "unit": "ns",
            "range": "± 137005.72194562867"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36709799.0952381,
            "unit": "ns",
            "range": "± 237529.4368953823"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 59191996.5925926,
            "unit": "ns",
            "range": "± 66324.33146664927"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b491e4ca8aad0f43977d5c2a14e6584039dd372",
          "message": "chore(pack): advance PackageValidation baseline to 0.7.0 (#313)\n\nv0.7.0 published and the flatcontainer index has it (~2 min after Publish), so the baseline can\nmove off 0.6.0. Doing this before the CDN catches up fails the pack with NU1102.\n\nCarries an `internal` changelog fragment rather than the `no-changelog` label — the change is\nreal, just not consumer-visible.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T21:59:49-04:00",
          "tree_id": "5c9214824fb291cee2f18dc4483df29e216ac1c6",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/5b491e4ca8aad0f43977d5c2a14e6584039dd372"
        },
        "date": 1790129048752,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10085671.0546875,
            "unit": "ns",
            "range": "± 1518.7391032112944"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5148775.515625,
            "unit": "ns",
            "range": "± 5200.717663894422"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10153973.5234375,
            "unit": "ns",
            "range": "± 3551.817981936383"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5142203.84375,
            "unit": "ns",
            "range": "± 3463.239174964359"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10088986.838541666,
            "unit": "ns",
            "range": "± 3712.9535605638334"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5152576.786458333,
            "unit": "ns",
            "range": "± 6948.708363706774"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10085958.627604166,
            "unit": "ns",
            "range": "± 1231.1799686949732"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5153536.90625,
            "unit": "ns",
            "range": "± 7931.045721229879"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10072737.239583334,
            "unit": "ns",
            "range": "± 2373.3841960528785"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5143577.802083333,
            "unit": "ns",
            "range": "± 1781.8512338063797"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10088102.677083334,
            "unit": "ns",
            "range": "± 3788.698464482081"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5163609.161458333,
            "unit": "ns",
            "range": "± 14821.743481160014"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18535.097600301106,
            "unit": "ns",
            "range": "± 80.53625492310346"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 23118.23941040039,
            "unit": "ns",
            "range": "± 186.21313223401415"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26167.522033691406,
            "unit": "ns",
            "range": "± 121.9899371710092"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37575.10070800781,
            "unit": "ns",
            "range": "± 121.71136691228396"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35446.447428385414,
            "unit": "ns",
            "range": "± 177.83660040653942"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 57086.46466064453,
            "unit": "ns",
            "range": "± 115.78845159330423"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1840113.5611979167,
            "unit": "ns",
            "range": "± 1201.2171223253947"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2212514.1640625,
            "unit": "ns",
            "range": "± 2600.9761798212294"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2619033.4739583335,
            "unit": "ns",
            "range": "± 4979.378157581727"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3824105.7408854165,
            "unit": "ns",
            "range": "± 4996.027967378286"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3530791.3111979165,
            "unit": "ns",
            "range": "± 11624.140479988999"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5470438.596354167,
            "unit": "ns",
            "range": "± 3237.095259462004"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18785386.614583332,
            "unit": "ns",
            "range": "± 20543.204955034264"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22016632.260416668,
            "unit": "ns",
            "range": "± 443193.1204758601"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 25681739.125,
            "unit": "ns",
            "range": "± 131243.90396464834"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36345186.952380955,
            "unit": "ns",
            "range": "± 54012.969731313075"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36002805.23809523,
            "unit": "ns",
            "range": "± 161570.73177774294"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 59659911.629629634,
            "unit": "ns",
            "range": "± 165868.61803798538"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6bfda835b4ab21d95f5e9348e9fbab9251aaecab",
          "message": "test: clear the five LazyGuardTransformer analyzer alerts (#318)\n\nDrops the `= default` from the two-argument `TransformAsync` on the\n`ITransformWithCancellationAsync` double. The interface declares no default and\nthe one-argument overload directly above already supplies\n`CancellationToken.None`, so the default was pure overlap — it accounted for\nthree alerts at once (S1006, MA0061 and MethodOverloadWithOptionalParameter).\nEvery two-argument call site already passes a token explicitly, so no behaviour\nchanges.\n\nWaives S4456 on both doubles instead of refactoring them. The rule wants the\nparameter check split out of the iterator, which is the exact opposite of what\nthese fixtures are for: their null check must fire on enumeration so that an\nEAGER ArgumentNullException can only have come from the chain under test.\nSplitting them would make the fixture validate eagerly and defeat every test\nthat depends on it. Suppressed narrowly with a justification, matching the\nexisting S2190 waivers in this project.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T11:02:43-04:00",
          "tree_id": "7c01353e7969e118d11c5154a74f3bb46fb565fa",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/6bfda835b4ab21d95f5e9348e9fbab9251aaecab"
        },
        "date": 1790176139809,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10073759.033854166,
            "unit": "ns",
            "range": "± 788.3682952332853"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5168010.4375,
            "unit": "ns",
            "range": "± 8036.527645650464"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10070295.5078125,
            "unit": "ns",
            "range": "± 4113.865600437963"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5171792.436197917,
            "unit": "ns",
            "range": "± 6537.556187511243"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10072240.846354166,
            "unit": "ns",
            "range": "± 4442.279339792512"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5171548.153645833,
            "unit": "ns",
            "range": "± 5256.611093239371"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10074458.723958334,
            "unit": "ns",
            "range": "± 1795.7806353141439"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5174050.010416667,
            "unit": "ns",
            "range": "± 323.11962889309143"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10076048.528645834,
            "unit": "ns",
            "range": "± 1715.1940917990353"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5168448.486979167,
            "unit": "ns",
            "range": "± 2437.268246311003"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10082532.747395834,
            "unit": "ns",
            "range": "± 8638.871685038497"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5166383.686197917,
            "unit": "ns",
            "range": "± 2388.9423398638514"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 16409.06733194987,
            "unit": "ns",
            "range": "± 104.94015628951507"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 24355.751708984375,
            "unit": "ns",
            "range": "± 322.24182623322906"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 24349.12201944987,
            "unit": "ns",
            "range": "± 121.19254807012851"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37389.59338378906,
            "unit": "ns",
            "range": "± 53.68261414249421"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 31145.663004557293,
            "unit": "ns",
            "range": "± 183.12643555630734"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 54551.14697265625,
            "unit": "ns",
            "range": "± 23.10582446044597"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1702407.2376302083,
            "unit": "ns",
            "range": "± 9279.642664878036"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2311126.28515625,
            "unit": "ns",
            "range": "± 6059.507471492495"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2400663.205078125,
            "unit": "ns",
            "range": "± 18978.558485968377"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3760984.1966145835,
            "unit": "ns",
            "range": "± 5530.327767852846"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3031001.69921875,
            "unit": "ns",
            "range": "± 10462.747763158486"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5333326.703125,
            "unit": "ns",
            "range": "± 25933.89739344499"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 16399109.989583334,
            "unit": "ns",
            "range": "± 289091.3336667582"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 23894942.625,
            "unit": "ns",
            "range": "± 689442.4890238103"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 22989605.447916668,
            "unit": "ns",
            "range": "± 50059.577095631656"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36789897.4047619,
            "unit": "ns",
            "range": "± 310030.5033334896"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 29856380.583333332,
            "unit": "ns",
            "range": "± 195636.63546188382"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 54271013.699999996,
            "unit": "ns",
            "range": "± 291991.6518410051"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f704033ff3725ca5846ecd2b4907215edb76a9d",
          "message": "Merge vNext into main (#342)\n\n* feat(transformers): opt-in item-error policy on Select and SelectMany (#323)\n\n* feat(transformers): opt-in item-error policy on Select and SelectMany\n\nAdopts Abstractions' item-error handling in the first group of delegate-invoking\ntransformers, per option 1 of #197. A new `DelegateTransformerOptions` record\ncarries an `ErrorPolicy`; when the caller's delegate throws for one item the\npolicy chooses `Skip` (drop it and carry on) or `Abort` (re-throw). Skipped items\nare counted and exposed through `IReportsItemErrors.CurrentErrorItemCount`.\n\nConfiguration arrives as a record passed to the constructor, per ADR-0009 and the\nrest of the fleet. The existing constructors are untouched and delegate to the new\noverloads with a default record, so a transformer built the old way behaves exactly\nas before: the exception propagates and nothing is counted.\n\nThe record deliberately does NOT derive from Abstractions' `TransformerOptions`.\nThat one also carries SkipItemCount, MaximumItemCount and ReportingInterval, which\nthese transformers do not implement - they carry no counters by design - and which\nthis library already expresses as the separate SkipTransformer and TakeTransformer\nstages. Inheriting them would advertise settings that are silently ignored and give\none concept two spellings.\n\n`SelectMany` needed more care than `Select`: its selector returns a lazy sequence,\nso a throw can surface either when the selector is called or on a later MoveNext.\nBoth are covered by driving the inner enumerator by hand, because a try/catch\ncannot wrap a `yield` - a C# async iterator cannot resume after it throws. When the\ninner sequence fails partway, `Skip` abandons the remainder of that source item's\nexpansion and moves to the next item; results already yielded from it are kept, and\nthe source item is counted once. That matches the semantics Abstractions documents\nfor formats that cannot genuinely resume, and the tests pin it.\n\nAdds an `IsExternalInit` polyfill: `init` accessors need it on net462 through\nnetstandard2.0, whose reference assemblies do not ship the type. Mirrors the copy\nin Abstractions.\n\nVerified: full solution 0 warnings / 0 errors; 31 test assemblies pass; unit tests\n335 -> 349, the 14 new ones covering default-propagates, skip-drops-and-counts,\nabort-rethrows-without-counting, one-based item numbering, cumulative counting\nacross enumerations, the async selector forms, and null-argument guards.\n\nRefs #197.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix(transformers): define how disposal failures take part in the error policy\n\nAddresses all six review findings on #323.\n\nDisposal (the substantive pair). When an inner sequence's MoveNext threw and the\npolicy said Skip, the enumerator was disposed outside the catch, so a throwing\nDispose escaped and ended the run - the opposite of the continue semantics the\nskip had just chosen. The rule is now explicit and shared by both paths:\n\n  - the item already had a failure handled -> a cleanup error is swallowed.\n    Letting it escape would defeat the Skip, or displace the exception an Abort is\n    already propagating, and re-running the policy would count the item twice.\n  - the item did NOT fail -> a cleanup error is not an item-level data error and\n    still propagates unchanged.\n\nExtracted into DisposeAfterItem / DisposeAfterItemAsync, which also keeps both\niterators under the MA0051 length limit that inlining the rule broke.\n\nDocumentation. Three places contradicted the new behaviour: SelectTransformer's\nremarks claimed \"no item counters\" while adding CurrentErrorItemCount;\nSelectManyTransformer's remarks said exceptions propagate unconditionally; and\nDelegateTransformerOptions listed Where, DistinctBy and Cast as consumers, none of\nwhich accept it until the stacked PRs land. A caller could have read that last one\nand written a call that does not compile.\n\nCoverage. Adds the async-selector invocation path, which no test reached - an async\nselector that throws BEFORE returning its IAsyncEnumerable is a different path from\none that throws during enumeration - plus the sync equivalent and three tests\npinning the disposal rule, including one asserting the policy is consulted exactly\nonce when both MoveNext and Dispose throw for the same item.\n\nVerified: full solution 0 warnings / 0 errors; all 31 test assemblies pass; unit\ntests 349 -> 354 on this branch.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* perf(transformers): share one default options instance\n\nThe constructors that take no options allocated a fresh DelegateTransformerOptions\neach time, so opting OUT of error handling still cost a record per transformer.\nMeasured with GC.GetAllocatedBytesForCurrentThread: 24 B of the 40 B construction\noverhead this feature added.\n\nThe record is immutable - every property is init-only - and ErrorPolicy defaults to\na cached static lambda, so one shared instance is safe. Internal, so no public API\nchange.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\n\n* feat(transformers): opt-in item-error policy on Where and DistinctBy (#324)\n\n* feat(transformers): opt-in item-error policy on Where and DistinctBy\n\nSecond group for #197, extending DelegateTransformerOptions to the filtering\ntransformers. Existing constructors are untouched and delegate to the new\noverloads with a default Abort policy, so nothing changes unless a caller opts in.\n\nThe filtering transformers need one distinction the projecting ones do not: an\nitem the predicate deliberately rejects, or one dropped as a duplicate key, is\nthe transformer doing its job and is NOT counted as an error. Only a thrown\nexception is. Both are pinned by tests.\n\nDistinctBy guards the whole key-and-add step rather than just the key selector,\nbecause the comparer is caller-supplied too and a throw from its GetHashCode is\nequally an item-level failure. A test uses a deliberately throwing comparer.\n\nDistinctBy gets only the three-argument (keySelector, comparer, options)\nconstructor. A two-argument (keySelector, options) overload would be ambiguous\nwith the existing (keySelector, comparer) at any call site passing a literal null\ncomparer - CS0121, a source break - so callers wanting the default comparer with a\npolicy pass `comparer: null` explicitly. The reason is recorded on the ctor.\n\nVerified: full solution 0 warnings / 0 errors; all 31 test assemblies pass; unit\ntests 349 -> 359.\n\nRefs #197.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(transformers): correct the Where and DistinctBy remarks for the error policy\n\nBoth types' XML remarks still claimed no item counters, and Where's still said\npredicate exceptions always propagate. Both now implement IReportsItemErrors and\ncan skip a failing item, so the generated API documentation contradicted the API.\n\nThe same omission was made on #323 and fixed there; this is the matching pass for\nthe filtering pair. Each now states the default (propagate), the opt-in skip, and\nthe distinction that matters here: an item the predicate merely rejects, or one\ndropped as a duplicate key, is ordinary filtering and is never counted as an error.\n\nDistinctBy's wording also covers the comparer, not just the key selector, since a\nthrow from its GetHashCode goes through the same policy.\n\nDocumentation only. Full solution 0 warnings / 0 errors; all 31 test assemblies pass.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* perf(transformers): share the default options instance in Where and DistinctBy\n\nSame change as the Select pair: the constructors that take no options no longer\nallocate a record, so opting OUT of error handling costs nothing extra.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\n\n* feat(transformers): opt-in item-error policy on Cast (#325)\n\n* feat(transformers): opt-in item-error policy on Cast\n\nThird and last group for #197. The parameterless constructor is untouched and\ndelegates to the new overload with a default Abort policy, so the existing\nbehaviour - throw InvalidCastException at the first mismatch - is unchanged.\n\nCast is the odd one in this family: it invokes no caller-supplied delegate, so the\nfailure being handled is the cast itself and the exception handed to the policy is\nan InvalidCastException. Worth stating because the issue grouped it with the\ndelegate-invoking transformers.\n\nIt also overlaps OfTypeTransformer, which already drops mismatched items, so the\ntwo are now distinguished explicitly in the XML docs. OfType filters SILENTLY - no\nexception, no count, no record of what went missing. Cast with a Skip policy drops\nthe same items but accounts for them: each is counted in CurrentErrorItemCount and\npassed to the policy, which can log it or route it to a dead-letter collection. A\ntest asserts the two produce identical output while only the policy form reports a\ncount, so the reason both exist is pinned rather than left to the prose.\n\nOnly InvalidCastException is caught. Any other exception from the sequence is not\nan item-level conversion failure and still propagates.\n\nVerified: full solution 0 warnings / 0 errors; all 31 test assemblies pass; unit\ntests 359 -> 365.\n\nRefs #197.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(transformers): note Cast's opt-in counter in its remarks\n\nSame contradiction Copilot flagged on #323 and #324, caught here before review:\nthe remarks claimed no counters while the type now exposes CurrentErrorItemCount.\nThe three-way comparison with OfTypeTransformer already documented the behaviour;\nthis fixes the one line that still said otherwise.\n\nDocumentation only. Full solution 0 warnings / 0 errors; all 31 test assemblies\npass; unit tests 370 on this branch.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* perf(transformers): share the default options instance in Cast\n\nCompletes the change across all five adopters: no transformer allocates an options\nrecord on the default path.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\n\n* feat(transformers): opt-in item-error policy on SkipWhile, TakeWhile and Distinct (#327)\n\n* feat(transformers): opt-in item-error policy on SkipWhile, TakeWhile and Distinct\n\nFourth group for #197, covering the three transformers the issue's scope missed.\nAll three invoke a caller-supplied delegate per item and had exactly the exposure\nthe issue describes, so without them a predicate that threw in Where would be\nskippable while the identical predicate in SkipWhile or TakeWhile still ended the\nrun.\n\nThe two While transformers needed a decision the earlier groups did not, because\ntheir predicate controls sequence state rather than just the fate of one item:\n\n  - SkipWhile stays in the skipping phase when the predicate throws. A predicate\n    that threw returned no verdict, so treating it as the `false` that ends the\n    leading run would let the rest of the prefix through on the strength of a\n    failure.\n  - TakeWhile drops the item and keeps evaluating. Ending the sequence would be a\n    stronger action than Skip asks for, and again a throw is not a `false`.\n\nBoth are documented on the type and pinned by tests, including tests that a real\n`true`/`false` still behaves normally so the skip path has not weakened either.\n\nDistinct guards the whole `seen.Add(item)` step, since the caller's comparer can\nthrow from GetHashCode or Equals. A skipped item never enters the set, so an equal\nitem later in the stream is still a first occurrence - stated on the type. Like\nDistinctBy it gets only the two-argument (comparer, options) form, because a\nsingle-argument options overload would be ambiguous with the existing (comparer)\nat any call site passing a literal null.\n\nProgressReportingTransformer is deliberately NOT included even though it invokes an\nAction<T> per item: its callback is an observer, not a data transformation, so\n\"skip the item\" has no meaning - the item is passed through regardless.\n\nVerified: full solution 0 warnings / 0 errors; all 31 test assemblies pass; unit\ntests 370 -> 382.\n\nRefs #197.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(transformers): document the error policy on the group-4 types, and cover async SkipWhile\n\nAddresses the four review findings on #327.\n\nAll three types still claimed to implement only ITransformAsync, which stopped\nbeing true when they picked up IReportsItemErrors, and SkipWhile and TakeWhile\nstill said predicate exceptions propagate unconditionally. Each now documents the\ndefault, the opt-in skip, and the counter - including the state decision that is\nspecific to each:\n\n  - SkipWhile: a skipped failure stays in the leading skipping phase rather than\n    ending it.\n  - TakeWhile: a skipped failure does not end the sequence, while a genuine false\n    still does and is not counted.\n  - Distinct: a skipped item never enters the set, so an equal item later is still\n    a first occurrence; a duplicate is not an error.\n\nThis is the fourth time this omission has shipped in this series - reactively fixed\non #323 and #324, caught before review on #325, and missed again here. Adding the\ntype-level remarks belongs in the same edit as adding the interface, not after\nsomeone points at it.\n\nAlso adds the async SkipWhile policy test. The async predicate is a separate\nawait/catch path, and the phase-state decision is the feature's key semantic choice\nfor this type, so it should not have been asserted only through the synchronous\noverload - TakeWhile already had its async case.\n\nVerified: full solution 0 warnings / 0 errors; all 31 test assemblies pass; unit\ntests 382 -> 383. (One run showed OutOfMemoryException in the DocExamples Roslyn\ncompilation tests; that is machine memory pressure from repeated builds, not this\nchange - the project passes 6/6 in isolation after a build-server shutdown.)\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(progress-reporting): document callback-failure behaviour (#331) (#340)\n\nA throwing callback keeps propagating and ending the run. The remarks now\nsay so explicitly, note that the failing item is never yielded downstream,\nexplain why the type does not take an ErrorPolicy (Skip would drop data\nbecause telemetry failed), and show the try/catch pattern for callers who\nwant the run to survive. A test pins the partial-yield behaviour.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(release): gate the release on SourceLink symbol integrity (#330) (#341)\n\n* ci(release): gate the release on SourceLink symbol integrity\n\nAdds the two release-time SourceLink jobs from the ETL-SqlBulkCopy pilot, so a\nmis-packed or un-ingested symbol package fails the release instead of reaching\nconsumers as a silently broken debugging experience.\n\nsourcelink-snupkg (pre-publish, blocking) derives the expected TFM set from the\nruntime .nupkg -- every lib/<tfm>/ shipping the assembly must have a matching PDB\nin the .snupkg -- and checks each PDB is portable. Added to publish-nuget's needs,\nso a failure stops the push to NuGet rather than being found afterwards. Merely\nasserting \"at least one PDB exists\", as Etl-DbClient's original does, passes while\na single TFM is silently missing its symbols.\n\nsourcelink-symbol-server-smoke (post-publish) polls nuget.org's SSQP endpoint with\ndotnet-symbol for up to 30 minutes. Terminal job: it does not gate artifact attach,\nso slow ingestion cannot hold up the release assets.\n\ndotnet-symbol is pinned in .config/dotnet-tools.json rather than installed\nunversioned, and invoked as `dotnet dotnet-symbol` -- `dotnet tool restore`\ninstalls into the manifest and does NOT put the tool on PATH.\n\nNo emitted shell expression contains a backslash: the awk field form is used\ndeliberately, after a sed backreference lost its escape and wrote a 0x01 control\ncharacter into a workflow during the pilot.\n\nBoth files are protected, so this stays homogeneous for the guard. Verified: the\nworkflow parses and the needs wiring reads back as intended; the manifest parses\nas JSON.\n\n\n\n* ci(release): make the SourceLink jobs package-agnostic and identical fleet-wide\n\nDerives the expected symbol set from the package contents instead of a\nhard-coded package name: each lib/<tfm>/<assembly>.dll in the runtime .nupkg\nmust have a matching .pdb in the .snupkg, compared as <tfm>/<assembly> pairs.\n\nTwo reasons. It handles a repo that ships more than one package with no change,\nwhich ETL-Abstractions needs (it ships four). And with the package name gone the\ntwo job bodies are byte-identical in every repo -- verified by hashing them\nacross all six, which yields a single distinct body -- so the jobs are now\ncopy-paste uniform and trivial to keep in sync or fold into the template later.\n\nAlso strictly more thorough than the previous form: it checks every shipped\nassembly, not just the one named package, and the portable-PDB magic check now\ncovers every .pdb in the .snupkg rather than one filename.\n\nVerified on real packages: the pair form reports 8 expected and 8 present for a\nhealthy package with nothing missing.\n\n\n\n* ci(release): fix actionlint findings and probe every shipped package\n\nTwo fixes, both found after the first push.\n\nactionlint failed on all seven PRs, same root cause: shellcheck flagged the\nresult-reporting lines with SC2086 (unquoted $missing / $expected / $actual) and\nSC2116 (the useless `$(echo ...)` used to squash newlines onto one line). They\nnow echo the quoted variables directly over several lines, which is both\nlint-clean and easier to read in a log. Reproduced locally with actionlint 1.7.12\n-- CI's pinned version -- plus shellcheck 0.10.0, since actionlint only runs the\nshellcheck rules when shellcheck is on PATH; without it the workflow lints clean\nand the failure is invisible.\n\nThe post-publish smoke probed only ONE package and picked the lexicographically\nlast DLL, which my comment wrongly described as \"the newest TFM\" (sorting puts\nnetstandard2.0 last, not net10.0). It now collects one probe DLL per shipped\npackage and requires every one to be served, which matters because symbol\ningestion is per symbol package -- a repo shipping four packages had three of\nthem unverified. All packages share a single 30-minute budget rather than one\neach, so adding packages does not multiply worst-case wall clock. The output\ndirectory is emptied before each probe: otherwise a PDB fetched for an earlier\npackage would make the check pass for every package after it.\n\nThe TFM of the probe DLL is irrelevant -- the symbol server is queried by the\nsignature embedded in the assembly -- so the comment now says that instead of\nclaiming a preference it was not implementing.\n\nVerified: actionlint + shellcheck clean in all seven repos, YAML parses, and the\ntwo job bodies still hash to a single distinct body across all seven.\n\n\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>\n\n* test: close the unit-test coverage gaps in the error-policy suites (#343)\n\nThe 100% test-assembly gate does not run on vNext PRs, so these gaps only\nsurfaced on the vNext -> main PR (#342):\n\n- ThrowingComparer.Equals (DistinctBy, Distinct) was never reached because\n  no input produced a hash match. New tests feed a duplicate after the\n  skipped item, which also pins that a skipped item does not break\n  de-duplication of later items.\n- The SelectMany disposal helpers' explicit non-generic members were never\n  called. A small test exercises them directly.\n- The SkipWhile \"predicate stops after the prefix\" test used an unreachable\n  throw arm; it now records the items the predicate saw and asserts [1, 2].\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-26T15:02:36-04:00",
          "tree_id": "6d516b6d84f4e36b7e6d2916a8d8cc3c12148a86",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/9f704033ff3725ca5846ecd2b4907215edb76a9d"
        },
        "date": 1790449620723,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10079479.786458334,
            "unit": "ns",
            "range": "± 3743.0502652472246"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5157116.375,
            "unit": "ns",
            "range": "± 24407.441322271912"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10128039.5625,
            "unit": "ns",
            "range": "± 4852.037885299419"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5143849.046875,
            "unit": "ns",
            "range": "± 1059.9589505578392"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10076033.567708334,
            "unit": "ns",
            "range": "± 5624.692184749054"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5144384.036458333,
            "unit": "ns",
            "range": "± 614.906619360241"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10075526.479166666,
            "unit": "ns",
            "range": "± 284.34939674119823"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5142338.078125,
            "unit": "ns",
            "range": "± 2289.045796067466"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10074609.604166666,
            "unit": "ns",
            "range": "± 501.1492929765655"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5144747.440104167,
            "unit": "ns",
            "range": "± 1297.1176279610943"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10073058.166666666,
            "unit": "ns",
            "range": "± 68.78611504072485"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5150194.481770833,
            "unit": "ns",
            "range": "± 23289.34682222024"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18843.093002319336,
            "unit": "ns",
            "range": "± 60.50551384056765"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22580.719696044922,
            "unit": "ns",
            "range": "± 94.6497788696364"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25868.413126627605,
            "unit": "ns",
            "range": "± 109.73305576063113"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 36900.591135660805,
            "unit": "ns",
            "range": "± 92.6705172379785"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36348.72682698568,
            "unit": "ns",
            "range": "± 79.51689354234387"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 60077.20585123698,
            "unit": "ns",
            "range": "± 154.66168339779787"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1917215.5247395833,
            "unit": "ns",
            "range": "± 942.3147132258695"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2180459.36328125,
            "unit": "ns",
            "range": "± 13950.896114913861"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2634580.6751302085,
            "unit": "ns",
            "range": "± 16888.604778283967"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3800194.23828125,
            "unit": "ns",
            "range": "± 1266.784179160142"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3605292.8138020835,
            "unit": "ns",
            "range": "± 4420.474576641306"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5517898.341145833,
            "unit": "ns",
            "range": "± 13538.54489562632"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18254476.239583332,
            "unit": "ns",
            "range": "± 151077.31527842185"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21605218.427083332,
            "unit": "ns",
            "range": "± 55727.156032801744"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26322768.375,
            "unit": "ns",
            "range": "± 85144.79449592282"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36657504.78571429,
            "unit": "ns",
            "range": "± 85147.4371082417"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36333038.47619047,
            "unit": "ns",
            "range": "± 22436.624851254463"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 59544489.74074074,
            "unit": "ns",
            "range": "± 124731.65645627017"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "adfc69ff7e1e0e08577f41afb39e51f91229ff41",
          "message": "release: v0.8.0 (#344)\n\nMINOR bump from 0.7.0: new public surface (DelegateTransformerOptions and\nan options overload plus CurrentErrorItemCount on eight delegate-invoking\ntransformers), no removals.\n\n- <Version> 0.7.0 -> 0.8.0 (AssemblyVersion derives 0.8.0.0)\n- PublicAPI.Unshipped folded into Shipped (35 entries, ordinal order kept)\n- CHANGELOG [0.8.0] assembled from the 7 fragments; PR references corrected\n  to the originating PRs, and an entry added for #320 (trim/AOT declaration),\n  which touched only protected files and so could not carry a fragment\n- PackageValidationBaselineVersion stays at 0.7.0 until 0.8.0 is on the CDN\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-26T15:43:20-04:00",
          "tree_id": "3a734942bd8e55acb1c31f5803fef95c2b7a0729",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/adfc69ff7e1e0e08577f41afb39e51f91229ff41"
        },
        "date": 1790452050749,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10064844.291666666,
            "unit": "ns",
            "range": "± 4411.762277469588"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5156311.018229167,
            "unit": "ns",
            "range": "± 34652.74441127975"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10075610.083333334,
            "unit": "ns",
            "range": "± 3782.2420604053555"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5147372.145833333,
            "unit": "ns",
            "range": "± 2442.800509493754"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10110176.265625,
            "unit": "ns",
            "range": "± 3520.7441530672777"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5137790.8203125,
            "unit": "ns",
            "range": "± 2978.044854384185"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10076803.979166666,
            "unit": "ns",
            "range": "± 38226.191537648396"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5134485.859375,
            "unit": "ns",
            "range": "± 2473.926208641483"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10082130.4609375,
            "unit": "ns",
            "range": "± 9406.166584698136"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5146692.697916667,
            "unit": "ns",
            "range": "± 4818.593679829197"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10078424.203125,
            "unit": "ns",
            "range": "± 1578.6188012246903"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5139250.497395833,
            "unit": "ns",
            "range": "± 8349.361244325986"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19032.111785888672,
            "unit": "ns",
            "range": "± 37.05341794328916"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22166.404688517254,
            "unit": "ns",
            "range": "± 103.03983274583426"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 27407.55258178711,
            "unit": "ns",
            "range": "± 54.564832274612144"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 36999.46498616537,
            "unit": "ns",
            "range": "± 134.80681114972927"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36150.43688964844,
            "unit": "ns",
            "range": "± 135.10320337744275"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 59798.60262044271,
            "unit": "ns",
            "range": "± 116.02570700974088"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1913103.6484375,
            "unit": "ns",
            "range": "± 10625.552524696037"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2184517.1731770835,
            "unit": "ns",
            "range": "± 3410.235645129093"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2553743.0963541665,
            "unit": "ns",
            "range": "± 274.2292749809019"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3924425,
            "unit": "ns",
            "range": "± 3468.3537654374477"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3966532.0416666665,
            "unit": "ns",
            "range": "± 28548.432840244164"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5496194.567708333,
            "unit": "ns",
            "range": "± 9507.240031304444"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18611237.760416668,
            "unit": "ns",
            "range": "± 21185.114813575783"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21893019.854166668,
            "unit": "ns",
            "range": "± 100367.45398411894"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26965123.1875,
            "unit": "ns",
            "range": "± 53993.54579384097"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 37184919,
            "unit": "ns",
            "range": "± 73143.7320928448"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 37161384.80952381,
            "unit": "ns",
            "range": "± 146844.45342812242"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 60029955.70370371,
            "unit": "ns",
            "range": "± 177059.35805909993"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1fcc92bc573218440c4f43f5b73d3570bb661c41",
          "message": "chore(pack): advance PackageValidation baseline to 0.8.0 (#345)\n\nv0.8.0 is published and indexed on the NuGet flatcontainer CDN, so the\nnext release validates its API surface against what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-26T16:30:16-04:00",
          "tree_id": "cca2948e5297d26688d2bbf9303db82ce611dafa",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/1fcc92bc573218440c4f43f5b73d3570bb661c41"
        },
        "date": 1790455005468,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10054205.739583334,
            "unit": "ns",
            "range": "± 3310.6744442726904"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5137519.432291667,
            "unit": "ns",
            "range": "± 836.3596394814543"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10054307.697916666,
            "unit": "ns",
            "range": "± 4982.234359939979"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5142932.341145833,
            "unit": "ns",
            "range": "± 3649.377099770444"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10048240.880208334,
            "unit": "ns",
            "range": "± 851.4580268960738"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5149694.446614583,
            "unit": "ns",
            "range": "± 3708.698893982417"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10049413.950520834,
            "unit": "ns",
            "range": "± 1953.7933095565916"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5144410.66796875,
            "unit": "ns",
            "range": "± 2628.1684940733435"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10051592.9375,
            "unit": "ns",
            "range": "± 2782.533070044033"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5145673.5,
            "unit": "ns",
            "range": "± 11163.138258816893"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10048362.752604166,
            "unit": "ns",
            "range": "± 355.438415372334"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5142818.8671875,
            "unit": "ns",
            "range": "± 1994.9216507214237"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 21035.15157063802,
            "unit": "ns",
            "range": "± 32.83219110337268"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 29737.13294474284,
            "unit": "ns",
            "range": "± 33.49168191867734"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 32331.457784016926,
            "unit": "ns",
            "range": "± 58.160544322648384"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 47138.352213541664,
            "unit": "ns",
            "range": "± 176.1384058408575"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 38220.876302083336,
            "unit": "ns",
            "range": "± 62.680556277740365"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 70848.98592122395,
            "unit": "ns",
            "range": "± 139.69552619314274"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 2060589.6002604167,
            "unit": "ns",
            "range": "± 1309.3554735066373"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2906445.8391927085,
            "unit": "ns",
            "range": "± 708.965590448609"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2852559.9869791665,
            "unit": "ns",
            "range": "± 7628.514170056585"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 4692374.251302083,
            "unit": "ns",
            "range": "± 1839.3414982974782"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3869513.2662760415,
            "unit": "ns",
            "range": "± 3454.3999003199915"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 6628074.828125,
            "unit": "ns",
            "range": "± 11116.015198597328"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20769059.96875,
            "unit": "ns",
            "range": "± 131978.3076182016"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 29429655.239583332,
            "unit": "ns",
            "range": "± 77620.0342675563"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 29460205.40625,
            "unit": "ns",
            "range": "± 101907.78973913439"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 46644842.63636363,
            "unit": "ns",
            "range": "± 303244.3615017742"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 39315782.589743584,
            "unit": "ns",
            "range": "± 205085.0372460518"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 69146339.25,
            "unit": "ns",
            "range": "± 162659.39024216562"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2fb13aa55ab38bf88289add9496e19f6f6ace9d6",
          "message": "refactor: document the ignored disposal errors in SelectManyTransformer (#347)\n\n* refactor: document the deliberately ignored disposal errors in SelectManyTransformer\n\nThe two empty `catch when (failureHandled)` blocks in DisposeAfterItem and\nDisposeAfterItemAsync now carry a comment saying why the cleanup error is\nignored (S108, S2486). No behaviour change.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* chore: add changelog fragment\n\nThe no-changelog label was applied after the PR-opened event fired,\nso the fragment check never saw it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T13:39:56-04:00",
          "tree_id": "da87661cb0abe8a61669c4ad0ed0e57c5c34a79f",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/2fb13aa55ab38bf88289add9496e19f6f6ace9d6"
        },
        "date": 1791827050298,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10068913.442708334,
            "unit": "ns",
            "range": "± 7373.775140363179"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5179633.6328125,
            "unit": "ns",
            "range": "± 32972.63015495225"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10077823.171875,
            "unit": "ns",
            "range": "± 1856.482599063347"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5150235.768229167,
            "unit": "ns",
            "range": "± 5042.007931927125"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10078146.057291666,
            "unit": "ns",
            "range": "± 2452.581782825716"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5150157.99609375,
            "unit": "ns",
            "range": "± 2052.1284769598874"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10128272.494791666,
            "unit": "ns",
            "range": "± 3898.424372389387"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5153342.341145833,
            "unit": "ns",
            "range": "± 5381.905962251604"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10129119.880208334,
            "unit": "ns",
            "range": "± 3717.369339332994"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5168875.575520833,
            "unit": "ns",
            "range": "± 29983.02350801143"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10076743.489583334,
            "unit": "ns",
            "range": "± 7793.127227717129"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5158283.666666667,
            "unit": "ns",
            "range": "± 7776.095850217722"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19291.90052286784,
            "unit": "ns",
            "range": "± 70.88456841425095"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22408.82144165039,
            "unit": "ns",
            "range": "± 70.51105478624476"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26374.96550496419,
            "unit": "ns",
            "range": "± 93.00404609000867"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37449.27309163412,
            "unit": "ns",
            "range": "± 80.91383031678754"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36027.06841023763,
            "unit": "ns",
            "range": "± 94.73008777815687"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 57058.007161458336,
            "unit": "ns",
            "range": "± 126.67018210279178"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1933694.6080729167,
            "unit": "ns",
            "range": "± 9028.128015875087"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2178422.3255208335,
            "unit": "ns",
            "range": "± 866.2599348224228"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2576327.541015625,
            "unit": "ns",
            "range": "± 7131.290107279135"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3729480.3893229165,
            "unit": "ns",
            "range": "± 3177.516534319182"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3608203.9114583335,
            "unit": "ns",
            "range": "± 4012.8780284786553"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5485598.638020833,
            "unit": "ns",
            "range": "± 15358.661611950316"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18868469.90625,
            "unit": "ns",
            "range": "± 16380.46579136235"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21724159.739583332,
            "unit": "ns",
            "range": "± 72399.46618446332"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26385521.947916668,
            "unit": "ns",
            "range": "± 64793.257446690084"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 39932516.92307693,
            "unit": "ns",
            "range": "± 277884.78011511674"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36808190.52380952,
            "unit": "ns",
            "range": "± 165974.09882950675"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 65778394.74074074,
            "unit": "ns",
            "range": "± 102459.80958678179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3c77f41b270c91d391ff67d2de91000c74aa01ea",
          "message": "fix(select-many): clear AssignNullToNotNullAttribute InspectCode alerts (#411)\n\n* fix(select-many): read Current outside the try so no unassigned local is yielded\n\nCloses #357\nCloses #358\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* fix(tests): drop redundant explicit tuple component name (#412)\n\nCloses #402\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* chore(changelog): add fragment for the SelectMany alert fix\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T16:50:11-04:00",
          "tree_id": "60c26e5e630741536cc10be97de7d3ca2d965213",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/3c77f41b270c91d391ff67d2de91000c74aa01ea"
        },
        "date": 1792184165391,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10098358.796875,
            "unit": "ns",
            "range": "± 2048.713840294457"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5128060.630208333,
            "unit": "ns",
            "range": "± 5517.417185221025"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10093967.848958334,
            "unit": "ns",
            "range": "± 1305.5257388007421"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5137500.697916667,
            "unit": "ns",
            "range": "± 281.0677806337541"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10095754.869791666,
            "unit": "ns",
            "range": "± 1286.1671637955587"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5139658.397135417,
            "unit": "ns",
            "range": "± 2902.680167417213"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10094508.354166666,
            "unit": "ns",
            "range": "± 1888.002602419164"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5137757.666666667,
            "unit": "ns",
            "range": "± 17945.89097710101"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10095989.255208334,
            "unit": "ns",
            "range": "± 1185.017967102934"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5137026.3671875,
            "unit": "ns",
            "range": "± 662.2358769271362"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10100884.760416666,
            "unit": "ns",
            "range": "± 850.3306457564787"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5138086.158854167,
            "unit": "ns",
            "range": "± 1705.6059110187164"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 13892.800399780273,
            "unit": "ns",
            "range": "± 41.697735422358164"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 17281.18445332845,
            "unit": "ns",
            "range": "± 77.59162362971581"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 19676.217519124348,
            "unit": "ns",
            "range": "± 47.26908611904106"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 29249.045786539715,
            "unit": "ns",
            "range": "± 103.5297866664491"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 25679.59507751465,
            "unit": "ns",
            "range": "± 122.3337387409966"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 43650.09979248047,
            "unit": "ns",
            "range": "± 100.83224984805786"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1346410.537109375,
            "unit": "ns",
            "range": "± 3461.4986057033484"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1619942.1881510417,
            "unit": "ns",
            "range": "± 1041.7147742121983"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 1933685.6432291667,
            "unit": "ns",
            "range": "± 5110.893219710417"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2884543.515625,
            "unit": "ns",
            "range": "± 923.7511149522302"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2578336.65625,
            "unit": "ns",
            "range": "± 20374.017499423953"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4507004.770833333,
            "unit": "ns",
            "range": "± 4263.757435985393"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 13533186.489583334,
            "unit": "ns",
            "range": "± 19201.169620456418"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 16044054.21875,
            "unit": "ns",
            "range": "± 47238.69697743553"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 20159001.958333332,
            "unit": "ns",
            "range": "± 23019.61905751396"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 28547406.572916668,
            "unit": "ns",
            "range": "± 28573.791432251375"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 27403171.333333332,
            "unit": "ns",
            "range": "± 91029.98217921487"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 42672755.666666664,
            "unit": "ns",
            "range": "± 242276.12256973202"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47472ca2c6f9b4a97d1a74c0c5d1f7bbf2d17d19",
          "message": "fix(select-many): suppress the InspectCode false positive on the enumerator read (#417)\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T20:29:47-04:00",
          "tree_id": "28edfb3a529a24fff1c30eb041caaa6a83dbfc26",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/47472ca2c6f9b4a97d1a74c0c5d1f7bbf2d17d19"
        },
        "date": 1792197305443,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10072594.354166666,
            "unit": "ns",
            "range": "± 1993.160816667086"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5163266.53125,
            "unit": "ns",
            "range": "± 3787.718947879449"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10086749.6796875,
            "unit": "ns",
            "range": "± 27880.05804983305"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5166072.3046875,
            "unit": "ns",
            "range": "± 6630.374983223185"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10102035.4609375,
            "unit": "ns",
            "range": "± 655.1133696541457"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5162160.901041667,
            "unit": "ns",
            "range": "± 96.77404843763183"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10071747.122395834,
            "unit": "ns",
            "range": "± 1142.3898596319796"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5175143.337239583,
            "unit": "ns",
            "range": "± 17024.623444138"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10070736.955729166,
            "unit": "ns",
            "range": "± 671.9502549303122"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5162356.283854167,
            "unit": "ns",
            "range": "± 2821.783911358763"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10101525.002604166,
            "unit": "ns",
            "range": "± 310.1312538468676"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5160970.34765625,
            "unit": "ns",
            "range": "± 657.3045553648765"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 15076.443359375,
            "unit": "ns",
            "range": "± 60.658096581988694"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 23025.51819864909,
            "unit": "ns",
            "range": "± 1803.5455631257075"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 21017.63835652669,
            "unit": "ns",
            "range": "± 56.39990982093143"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 32820.33150227865,
            "unit": "ns",
            "range": "± 37.499792416034445"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 28078.502024332684,
            "unit": "ns",
            "range": "± 22.49197459104245"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 46186.92000325521,
            "unit": "ns",
            "range": "± 70.28110547335868"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1488771.8720703125,
            "unit": "ns",
            "range": "± 777.8675578952275"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2051569.4264322917,
            "unit": "ns",
            "range": "± 689.0992773846162"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2065634.0891927083,
            "unit": "ns",
            "range": "± 1260.392328395113"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3275676.125,
            "unit": "ns",
            "range": "± 614.2883500581888"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2757485.8151041665,
            "unit": "ns",
            "range": "± 793.3612210167213"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4965359.682291667,
            "unit": "ns",
            "range": "± 347312.45098550624"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21237728.53125,
            "unit": "ns",
            "range": "± 86442.2708252495"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21367831.291666668,
            "unit": "ns",
            "range": "± 1415216.270404231"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 21077934.5,
            "unit": "ns",
            "range": "± 14349.106990295435"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 32499416.8125,
            "unit": "ns",
            "range": "± 24140.9625216696"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 29426990.78125,
            "unit": "ns",
            "range": "± 2485567.9826376243"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 50644435.36666667,
            "unit": "ns",
            "range": "± 4281008.058688538"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aff27e34ce41f19af15ece6612a84e07d7ecc133",
          "message": "fix(select-many): match LINQ SelectMany results and errors in both selector paths (#420)\n\n* fix(select-many): read Current inside the error-policy guard in the sync path again\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(select-many): match LINQ SelectMany when disposing a failed item's sequence also throws\n\nUnder the default (Abort) policy the disposal exception now replaces the original one, as\nwith LINQ's SelectMany and a foreach loop. Only a Skip still swallows the cleanup error.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(select-many): LINQ-parity tests for both selector paths\n\n12 scenarios each, comparing items, the escaping exception and the inner sequences disposed\nwith Enumerable.SelectMany and AsyncEnumerable.SelectMany under the default options.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T14:24:02-04:00",
          "tree_id": "49d76008d6536c772ac8a61362e41cc26cec01cc",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/aff27e34ce41f19af15ece6612a84e07d7ecc133"
        },
        "date": 1792261791170,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10140424.010416666,
            "unit": "ns",
            "range": "± 769.7362100675741"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5194404.934895833,
            "unit": "ns",
            "range": "± 80840.56970475274"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10128581.364583334,
            "unit": "ns",
            "range": "± 868.1890978650289"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5139282.733072917,
            "unit": "ns",
            "range": "± 2026.057626525413"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10077307.0703125,
            "unit": "ns",
            "range": "± 4803.673091796689"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5144473.596354167,
            "unit": "ns",
            "range": "± 1938.1187446730303"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10088530.807291666,
            "unit": "ns",
            "range": "± 23900.902847392426"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5144831.5625,
            "unit": "ns",
            "range": "± 1069.8366332361052"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10083255.822916666,
            "unit": "ns",
            "range": "± 1425.0240678934235"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5145379.848958333,
            "unit": "ns",
            "range": "± 10315.714041088508"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10081876.692708334,
            "unit": "ns",
            "range": "± 3847.182799212938"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5160539.255208333,
            "unit": "ns",
            "range": "± 20847.33204809037"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18748.797200520832,
            "unit": "ns",
            "range": "± 17.857551105181795"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22387.65803527832,
            "unit": "ns",
            "range": "± 380.3279882034773"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25904.343877156574,
            "unit": "ns",
            "range": "± 38.15286895622858"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 36458.73354085287,
            "unit": "ns",
            "range": "± 70.42687343558282"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36101.416076660156,
            "unit": "ns",
            "range": "± 154.63790815694188"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 59993.519205729164,
            "unit": "ns",
            "range": "± 94.9690745752015"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1871330.8932291667,
            "unit": "ns",
            "range": "± 365.32566667144084"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2167454.47265625,
            "unit": "ns",
            "range": "± 2164.8246840363113"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2658280.3177083335,
            "unit": "ns",
            "range": "± 5678.802247574867"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3781195.5234375,
            "unit": "ns",
            "range": "± 6561.89292578639"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3579297.3203125,
            "unit": "ns",
            "range": "± 4614.372464251865"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5511794.591145833,
            "unit": "ns",
            "range": "± 2713.2681598168674"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 17412280.9375,
            "unit": "ns",
            "range": "± 381959.5410116535"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21578555.145833332,
            "unit": "ns",
            "range": "± 17853.9979688859"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26526111.46875,
            "unit": "ns",
            "range": "± 58096.43249289381"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36081188.40476191,
            "unit": "ns",
            "range": "± 57237.278946290746"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 37417006.88095238,
            "unit": "ns",
            "range": "± 721812.8933270635"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 57487212.14814815,
            "unit": "ns",
            "range": "± 165336.8132987383"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "437c2dcbc1ab7eaf258fde5a824f6a5ef8624c69",
          "message": "release: v0.8.1 (#422)\n\nPATCH from v0.8.0. One consumer-visible fix: SelectManyTransformer now surfaces the same exception as LINQ's SelectMany when an item fails and disposing its inner sequence also throws (#420). Everything else is internal: InspectCode cleanup with no behaviour change, the cross-OS byte-identical build (#418), LINQ-parity test suites (#420, #421), CI hardening and docs. No public API change; package dependencies unchanged.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T15:39:51-04:00",
          "tree_id": "b35cfdd843892f8764f488beca58476b33d60dbf",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/437c2dcbc1ab7eaf258fde5a824f6a5ef8624c69"
        },
        "date": 1792266355182,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10078320.958333334,
            "unit": "ns",
            "range": "± 1406.487842241926"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5142593.859375,
            "unit": "ns",
            "range": "± 6876.103101990375"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10078016.354166666,
            "unit": "ns",
            "range": "± 868.274180106257"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5140511.997395833,
            "unit": "ns",
            "range": "± 2170.0390458398583"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10077336.265625,
            "unit": "ns",
            "range": "± 1036.4541628501731"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5168973.1015625,
            "unit": "ns",
            "range": "± 30768.956666380247"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10074920.28125,
            "unit": "ns",
            "range": "± 3143.2781465909025"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5147222.567708333,
            "unit": "ns",
            "range": "± 1511.8569629633535"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10083302.4296875,
            "unit": "ns",
            "range": "± 2178.8578665298623"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5137909.598958333,
            "unit": "ns",
            "range": "± 2117.491870971113"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10063724.838541666,
            "unit": "ns",
            "range": "± 2129.464071662928"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5147199.286458333,
            "unit": "ns",
            "range": "± 20066.81095795032"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18966.37989807129,
            "unit": "ns",
            "range": "± 51.21458611599205"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22203.11675008138,
            "unit": "ns",
            "range": "± 89.38418375972371"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26037.517339070637,
            "unit": "ns",
            "range": "± 64.76575174896136"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 36840.024434407555,
            "unit": "ns",
            "range": "± 103.59567818108226"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36802.78399658203,
            "unit": "ns",
            "range": "± 94.97445925565536"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 60158.20985921224,
            "unit": "ns",
            "range": "± 179.56130983988936"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1873574.7604166667,
            "unit": "ns",
            "range": "± 3888.6632682701625"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2166269.6419270835,
            "unit": "ns",
            "range": "± 853.2155527321519"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2546059.03515625,
            "unit": "ns",
            "range": "± 3591.877918978876"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3708273.34765625,
            "unit": "ns",
            "range": "± 9197.680407328304"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3537757.40234375,
            "unit": "ns",
            "range": "± 2384.279509358657"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5883684.7421875,
            "unit": "ns",
            "range": "± 10991.669258250253"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18599273.885416668,
            "unit": "ns",
            "range": "± 18304.713397264364"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21437356.510416668,
            "unit": "ns",
            "range": "± 25643.962451980908"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 25878029.083333332,
            "unit": "ns",
            "range": "± 131177.61126160633"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36961043.833333336,
            "unit": "ns",
            "range": "± 108202.59898950554"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 37826372.69047619,
            "unit": "ns",
            "range": "± 57733.39120528736"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 59608968.07407407,
            "unit": "ns",
            "range": "± 1005795.9822622536"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf749d9f7357dea6ab605d935470731a4f544284",
          "message": "chore(pack): advance PackageValidation baseline to 0.8.1 (#424)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T16:39:29-04:00",
          "tree_id": "3fc31aee4ed18e2da979c36f3346762c30162403",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/bf749d9f7357dea6ab605d935470731a4f544284"
        },
        "date": 1792269900825,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10095507.598958334,
            "unit": "ns",
            "range": "± 834.4718719124215"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5129459.315104167,
            "unit": "ns",
            "range": "± 6601.978567002914"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10096968.28125,
            "unit": "ns",
            "range": "± 1264.8733790538333"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5157481.111979167,
            "unit": "ns",
            "range": "± 34111.21517916845"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10100081.911458334,
            "unit": "ns",
            "range": "± 2919.1853567483577"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5129686.5078125,
            "unit": "ns",
            "range": "± 1808.650688409209"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10094917.997395834,
            "unit": "ns",
            "range": "± 1688.9803649471723"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5138657.25,
            "unit": "ns",
            "range": "± 1137.7652043982341"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10134938.260416666,
            "unit": "ns",
            "range": "± 65353.41680029611"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5136017.765625,
            "unit": "ns",
            "range": "± 450.7024535090985"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10096120.703125,
            "unit": "ns",
            "range": "± 1892.0675141948514"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5137544.611979167,
            "unit": "ns",
            "range": "± 1172.165853601965"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 14473.268137613932,
            "unit": "ns",
            "range": "± 55.63777807085986"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 16403.90442911784,
            "unit": "ns",
            "range": "± 73.89911179740989"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 19612.172658284504,
            "unit": "ns",
            "range": "± 37.04740476330476"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 29453.00993855794,
            "unit": "ns",
            "range": "± 74.97987355644335"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 26706.043833414715,
            "unit": "ns",
            "range": "± 46.81444515536254"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 46522.08647664388,
            "unit": "ns",
            "range": "± 587.3229164260732"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1348385.7233072917,
            "unit": "ns",
            "range": "± 3795.932025795917"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1620685.3125,
            "unit": "ns",
            "range": "± 720.3903561752012"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2069809.6315104167,
            "unit": "ns",
            "range": "± 11015.51707140745"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2867160.1471354165,
            "unit": "ns",
            "range": "± 8008.432850721023"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2809751.052734375,
            "unit": "ns",
            "range": "± 2160.5636605345685"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4518913.763020833,
            "unit": "ns",
            "range": "± 1655.8956114137302"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 13682364.666666666,
            "unit": "ns",
            "range": "± 51180.01812536871"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 16088517.78125,
            "unit": "ns",
            "range": "± 19772.25762039395"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 20592855.96875,
            "unit": "ns",
            "range": "± 12683.064725531887"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 28788629.354166668,
            "unit": "ns",
            "range": "± 150374.89498216062"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 27042128.65625,
            "unit": "ns",
            "range": "± 111374.18914797164"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 43246992.55555556,
            "unit": "ns",
            "range": "± 242875.8302659558"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1a08beda8648fa546e1ded6e12595e9a59194d5",
          "message": "docs: say SkipItemCount/MaximumItemCount instead of \"Skip/Max\" in transformer remarks (#425)\n\n\"No Skip/Max\" read as if the error policy's ItemErrorAction.Skip were\nunsupported. Name the item-count properties, and on the six error-policy\ntransformers note that the limits are unrelated to ItemErrorAction.Skip.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T18:41:08-04:00",
          "tree_id": "6cdbdc4b8fcf8e0c9e3b836dc4789df1b3aa8eee",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/c1a08beda8648fa546e1ded6e12595e9a59194d5"
        },
        "date": 1792277234204,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10081793.21875,
            "unit": "ns",
            "range": "± 930.1960893534424"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5130823.421875,
            "unit": "ns",
            "range": "± 3617.318066024011"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10097937.390625,
            "unit": "ns",
            "range": "± 1250.5148395815509"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5139698.5703125,
            "unit": "ns",
            "range": "± 1143.9300252147814"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10096975.950520834,
            "unit": "ns",
            "range": "± 2358.4882591892892"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5184451.5546875,
            "unit": "ns",
            "range": "± 71934.92349318683"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10081860.03125,
            "unit": "ns",
            "range": "± 1408.9254097725452"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5139678.0625,
            "unit": "ns",
            "range": "± 656.1010029423912"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10095815.28125,
            "unit": "ns",
            "range": "± 870.2400375186094"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5142460.057291667,
            "unit": "ns",
            "range": "± 1738.1514098687558"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10097649.716145834,
            "unit": "ns",
            "range": "± 334.6665472306524"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5139822.661458333,
            "unit": "ns",
            "range": "± 1383.698781223362"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19093.152755737305,
            "unit": "ns",
            "range": "± 82.76458464905733"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 16550.14537556966,
            "unit": "ns",
            "range": "± 87.13138074916381"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 22781.2524210612,
            "unit": "ns",
            "range": "± 57.76582725117078"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 29761.761311848957,
            "unit": "ns",
            "range": "± 111.82376269017523"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 26575.294576009113,
            "unit": "ns",
            "range": "± 41.60869991130213"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 44150.15326944987,
            "unit": "ns",
            "range": "± 115.48622673100559"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1350803.6888020833,
            "unit": "ns",
            "range": "± 1622.2691879140991"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1638941.8359375,
            "unit": "ns",
            "range": "± 16563.75576624322"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 1917811.3515625,
            "unit": "ns",
            "range": "± 1589.655923674434"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2871375.578125,
            "unit": "ns",
            "range": "± 1727.0742350418343"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2596285.5625,
            "unit": "ns",
            "range": "± 1015.3602838535795"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4518537.4296875,
            "unit": "ns",
            "range": "± 723.1643367582394"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 14110554.005208334,
            "unit": "ns",
            "range": "± 49674.73363076479"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 16170065.645833334,
            "unit": "ns",
            "range": "± 23494.11245468806"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 20586558.895833332,
            "unit": "ns",
            "range": "± 17855.747646731656"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 29852954.572916668,
            "unit": "ns",
            "range": "± 294890.45153941726"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 27350873.46875,
            "unit": "ns",
            "range": "± 46593.540612499004"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 44692955.97222222,
            "unit": "ns",
            "range": "± 51309.451963492924"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e55d039955b667c69b7c77acc0e8ce9b4274c2fc",
          "message": "build(deps): bump certifi to 2026.10.23 in the semgrep requirements (supersedes #462) (#464)\n\nVersion and hash lines only, taken from Dependabot's #462; the rest of the\nlock (mcp 1.30.0 and opentelemetry 1.45.1 via semgrep-overrides.txt) is\nunchanged.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T20:47:44-05:00",
          "tree_id": "e5d44a1e4df47d4e6613b443691c45712742712a",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/e55d039955b667c69b7c77acc0e8ce9b4274c2fc"
        },
        "date": 1793670782809,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10084511.223958334,
            "unit": "ns",
            "range": "± 1392.8340503203426"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5135095.375,
            "unit": "ns",
            "range": "± 3117.892812720439"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10079569.046875,
            "unit": "ns",
            "range": "± 1143.0571662444247"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5136027.895833333,
            "unit": "ns",
            "range": "± 3021.4887962792204"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10081570.424479166,
            "unit": "ns",
            "range": "± 1357.166801514155"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5145513.345052083,
            "unit": "ns",
            "range": "± 9172.928698465112"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10079062.270833334,
            "unit": "ns",
            "range": "± 2601.8496302385342"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5139990.805989583,
            "unit": "ns",
            "range": "± 7210.528094639449"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10071659.104166666,
            "unit": "ns",
            "range": "± 781.5304375316495"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5132244.419270833,
            "unit": "ns",
            "range": "± 1113.3717579528698"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10084323.606770834,
            "unit": "ns",
            "range": "± 2101.4785958119105"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5133339.063802083,
            "unit": "ns",
            "range": "± 715.3671189595655"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 2372592.541015625,
            "unit": "ns",
            "range": "± 1490.7189650195867"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 6552840.846354167,
            "unit": "ns",
            "range": "± 55994.17273755376"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1239099.494140625,
            "unit": "ns",
            "range": "± 3041.6187512231636"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1407092.0475260417,
            "unit": "ns",
            "range": "± 4627.272143705632"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1819595.3203125,
            "unit": "ns",
            "range": "± 7379.039355783213"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 4986122.41796875,
            "unit": "ns",
            "range": "± 50906.38174492752"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 4685213.3984375,
            "unit": "ns",
            "range": "± 16653.949041787728"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 14222.551244099936,
            "unit": "ns",
            "range": "± 62.282425878745606"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 16392.691487630207,
            "unit": "ns",
            "range": "± 84.8926815690638"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 19976.370371500652,
            "unit": "ns",
            "range": "± 208.34411814229028"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 29824.430501302082,
            "unit": "ns",
            "range": "± 277.63806516893527"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 27179.743586222332,
            "unit": "ns",
            "range": "± 35.72934335488346"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 46436.24890136719,
            "unit": "ns",
            "range": "± 41.47107297170716"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1349358.888671875,
            "unit": "ns",
            "range": "± 1438.7887333048345"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1623319.3352864583,
            "unit": "ns",
            "range": "± 887.7638187183392"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2316571.0182291665,
            "unit": "ns",
            "range": "± 4378.7813158563995"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2872347.259765625,
            "unit": "ns",
            "range": "± 1634.0378622993583"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2598727.3697916665,
            "unit": "ns",
            "range": "± 8292.25650556814"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4511055.026041667,
            "unit": "ns",
            "range": "± 5885.286210090258"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 13482592.494791666,
            "unit": "ns",
            "range": "± 48633.3222367095"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 16161113.197916666,
            "unit": "ns",
            "range": "± 40882.639877410424"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 20490989.395833332,
            "unit": "ns",
            "range": "± 31597.101652666788"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 31241822.479166668,
            "unit": "ns",
            "range": "± 86564.79847834239"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 27456781.697916668,
            "unit": "ns",
            "range": "± 14459.297082009009"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 45280800.72222222,
            "unit": "ns",
            "range": "± 35875.38739689647"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f49f16b6f851a7402b0c1e1564230398fce270f",
          "message": "test: run the unit suite as a Native AOT executable (xunit.v3.aot) (#453)\n\n* ci(zizmor): move config to .github/zizmor.yml (#450)\n\nzizmor does not load a root .zizmor.yml; it reads zizmor.yml or .github/zizmor.yml.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test: run the unit suite as a Native AOT executable (xunit.v3.aot)\n\nAdds tests/Wolfgang.Etl.Transformers.Tests.Aot, a net10.0 Exe that links\nTests.Unit's sources (including Globalization/) and compiles them with the\nsource-generated xunit.v3.aot runner, so `dotnet publish -r <rid>` produces a\nnative test binary that proves the library under trimming + AOT. The 2.x unit\nproject is unchanged. InternalsVisibleTo is extended to the new assembly\nbecause the linked tests use internal constructors (ThrottleTransformer).\n\nFleet standard: claude-sessions/standards/aot-smoke.md (Tests.Aot, 2026-10-30).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: document .NET 10 as the lowest version supported for Native AOT\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* changelog: fragment for the Native AOT unit-suite run\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T18:30:43-05:00",
          "tree_id": "5ec827c08ea13f971d0dabab3e4bdd2e3b92a8c6",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/5f49f16b6f851a7402b0c1e1564230398fce270f"
        },
        "date": 1794181115692,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10114335.692708334,
            "unit": "ns",
            "range": "± 1433.6989151935227"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5172095.802083333,
            "unit": "ns",
            "range": "± 16220.581289874572"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10129201.5,
            "unit": "ns",
            "range": "± 741.0573466114461"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5185372.341145833,
            "unit": "ns",
            "range": "± 33845.77311784172"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10106960.526041666,
            "unit": "ns",
            "range": "± 292.38568409717664"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5163421.084635417,
            "unit": "ns",
            "range": "± 3882.9711447747272"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10127620,
            "unit": "ns",
            "range": "± 643.512740144681"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5168902.5859375,
            "unit": "ns",
            "range": "± 8257.437552287734"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10128561.260416666,
            "unit": "ns",
            "range": "± 1118.1456988211858"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5163313.059895833,
            "unit": "ns",
            "range": "± 4665.013177100921"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10150531.520833334,
            "unit": "ns",
            "range": "± 33497.95245178421"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5180413.924479167,
            "unit": "ns",
            "range": "± 33209.527541704556"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3066648.1536458335,
            "unit": "ns",
            "range": "± 3675.926717939549"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 8369570.291666667,
            "unit": "ns",
            "range": "± 40093.65894058228"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1610754.162109375,
            "unit": "ns",
            "range": "± 4017.520978174232"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1811717.3987630208,
            "unit": "ns",
            "range": "± 4566.852569320902"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1849222.9583333333,
            "unit": "ns",
            "range": "± 1784.02756271788"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 6369828.200520833,
            "unit": "ns",
            "range": "± 7409.9673262946135"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 5976410.466145833,
            "unit": "ns",
            "range": "± 34556.279586715704"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18566.484792073566,
            "unit": "ns",
            "range": "± 68.545419980739"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21132.278711954754,
            "unit": "ns",
            "range": "± 103.93577352207754"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25159.98743693034,
            "unit": "ns",
            "range": "± 46.67555188075025"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 38158.994537353516,
            "unit": "ns",
            "range": "± 109.23250270916363"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 35588.843658447266,
            "unit": "ns",
            "range": "± 90.26848096532427"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 59446.795918782555,
            "unit": "ns",
            "range": "± 107.85453543935556"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1827763.8736979167,
            "unit": "ns",
            "range": "± 1814.553216387013"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2086518.806640625,
            "unit": "ns",
            "range": "± 878.4043665740913"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2485022.9244791665,
            "unit": "ns",
            "range": "± 2560.6226501747046"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3711635.80859375,
            "unit": "ns",
            "range": "± 2661.7711725368354"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3383469.3385416665,
            "unit": "ns",
            "range": "± 690.0257919171903"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5813991.65625,
            "unit": "ns",
            "range": "± 1485.9458917185493"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 17451668.197916668,
            "unit": "ns",
            "range": "± 92470.86270800246"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20851318.635416668,
            "unit": "ns",
            "range": "± 245005.4809451941"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 25988428.75,
            "unit": "ns",
            "range": "± 39626.44073116469"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 38391681.547619045,
            "unit": "ns",
            "range": "± 100367.2662381209"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 35453471.155555554,
            "unit": "ns",
            "range": "± 230725.81670840556"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 55005486.6,
            "unit": "ns",
            "range": "± 571958.742322758"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08e38252b9490b551c8c50a09ee72a8c4df1d6ab",
          "message": "build(deps): bump the github-actions group with 4 updates (#749)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [actions/setup-dotnet](https://github.com/actions/setup-dotnet), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-10T11:51:50-05:00",
          "tree_id": "25648169be82c7f85a78ceca5b6c701ca8f124b1",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/08e38252b9490b551c8c50a09ee72a8c4df1d6ab"
        },
        "date": 1794329884443,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10110453.440104166,
            "unit": "ns",
            "range": "± 89.03531154813778"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5180866.248697917,
            "unit": "ns",
            "range": "± 906.2575447333212"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10109297.083333334,
            "unit": "ns",
            "range": "± 1902.2549074052604"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5180799.971354167,
            "unit": "ns",
            "range": "± 4251.001364714383"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10170048.578125,
            "unit": "ns",
            "range": "± 874.1102098337182"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5182303.3125,
            "unit": "ns",
            "range": "± 3836.442939197743"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10106353.796875,
            "unit": "ns",
            "range": "± 544.6140611349816"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5185464.328125,
            "unit": "ns",
            "range": "± 8424.599152152623"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10169904.723958334,
            "unit": "ns",
            "range": "± 327.58036284910145"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5175368.1171875,
            "unit": "ns",
            "range": "± 936.7196351121756"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10175745.395833334,
            "unit": "ns",
            "range": "± 8347.492750348598"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5189638.33203125,
            "unit": "ns",
            "range": "± 6480.56814233511"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3915132.6197916665,
            "unit": "ns",
            "range": "± 1698.294976812749"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 8684385.75,
            "unit": "ns",
            "range": "± 5953.087805022419"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 2011362.9544270833,
            "unit": "ns",
            "range": "± 6626.996626024993"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 2098815.6171875,
            "unit": "ns",
            "range": "± 4423.160276494424"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 2071861.9759114583,
            "unit": "ns",
            "range": "± 6443.39189217973"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 6982619.565104167,
            "unit": "ns",
            "range": "± 5061.567561471607"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 6463409.90234375,
            "unit": "ns",
            "range": "± 28782.026374530724"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 21738.289052327473,
            "unit": "ns",
            "range": "± 19.390362982991476"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 31231.964233398438,
            "unit": "ns",
            "range": "± 74.90467324428045"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 30444.96856689453,
            "unit": "ns",
            "range": "± 101.97228370904227"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 48270.215983072914,
            "unit": "ns",
            "range": "± 60.304865525532236"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 40075.3955485026,
            "unit": "ns",
            "range": "± 107.3369659698532"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 68816.97961425781,
            "unit": "ns",
            "range": "± 112.43303916543094"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 2193238.8196614585,
            "unit": "ns",
            "range": "± 809.6708637263306"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 3073726.3841145835,
            "unit": "ns",
            "range": "± 5646.425032943766"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 3061515.435546875,
            "unit": "ns",
            "range": "± 1086.7131808344334"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 4866044.697916667,
            "unit": "ns",
            "range": "± 3333.5251947021775"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 4063067.4713541665,
            "unit": "ns",
            "range": "± 6823.838805220428"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 6809759.505208333,
            "unit": "ns",
            "range": "± 1925.6334664760911"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21764843.947916668,
            "unit": "ns",
            "range": "± 164247.9492276973"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 31720691.4375,
            "unit": "ns",
            "range": "± 22693.80252782409"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 30292508.78125,
            "unit": "ns",
            "range": "± 241731.01026645792"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 48417570.90909091,
            "unit": "ns",
            "range": "± 10755.903486070272"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 39240131.71794872,
            "unit": "ns",
            "range": "± 4931.823577025417"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 68038294,
            "unit": "ns",
            "range": "± 34832.31071572592"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8a263689aa1cdbb1be85d5df1c9d088549d1f521",
          "message": "Bump the dotnet-dependencies group with 19 updates (#751)\n\nBumps coverlet.collector from 10.0.1 to 10.1.0\nBumps CsCheck from 4.8.0 to 5.0.1\nBumps cyclonedx from 6.2.0 to 6.3.1\nBumps docfx from 2.80.1 to 2.81.0\nBumps dotnet-reportgenerator-globaltool from 5.5.11 to 5.5.12\nBumps dotnet-symbol from 10.0.745401 to 10.0.750501\nBumps jetbrains.resharper.globaltools from 2026.2.2 to 2026.3.0\nBumps Meziantou.Analyzer from 3.0.200 to 3.0.322\nBumps Microsoft.Bcl.AsyncInterfaces from 10.0.11 to 11.0.0\nBumps microsoft.cst.devskim.cli from 1.0.90 to 1.0.100\nBumps Microsoft.SourceLink.GitHub from 10.0.400 to 11.0.100\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.7.23 to 18.12.1\nBumps nuget-license from 4.0.17 to 4.0.18\nBumps Roslynator.Analyzers from 5.0.0 to 5.0.1\nBumps SonarAnalyzer.CSharp from 10.33.0.1635 to 10.35.0.4138\nBumps System.Threading.Channels from 10.0.11 to 11.0.0\nBumps Wolfgang.Etl.Abstractions from 0.26.0 to 0.26.1\nBumps Wolfgang.Etl.TestKit from 0.26.0 to 0.26.1\nBumps xunit.v3.aot from 4.0.2 to 4.0.3\n\n---\nupdated-dependencies:\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: CsCheck\n  dependency-version: 5.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: cyclonedx\n  dependency-version: 6.3.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: docfx\n  dependency-version: 2.81.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.5.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-symbol\n  dependency-version: 10.0.750501\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.322\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.AsyncInterfaces\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: microsoft.cst.devskim.cli\n  dependency-version: 1.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 11.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.12.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: nuget-license\n  dependency-version: 4.0.18\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Roslynator.Analyzers\n  dependency-version: 5.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.35.0.4138\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Threading.Channels\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.Abstractions\n  dependency-version: 0.26.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.26.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.26.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: xunit.v3.aot\n  dependency-version: 4.0.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T11:33:44-05:00",
          "tree_id": "5261537aa4971f19052e2765fdf49fd796e8bfe0",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/8a263689aa1cdbb1be85d5df1c9d088549d1f521"
        },
        "date": 1794503213216,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10114080.583333334,
            "unit": "ns",
            "range": "± 4600.916705594621"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5119421.235677083,
            "unit": "ns",
            "range": "± 1791.7282197839463"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10082101.973958334,
            "unit": "ns",
            "range": "± 20362.483463009405"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5151652.598958333,
            "unit": "ns",
            "range": "± 49519.117140288945"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10127458.869791666,
            "unit": "ns",
            "range": "± 15254.568640358262"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5220034.6640625,
            "unit": "ns",
            "range": "± 114183.34392384702"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10150655.375,
            "unit": "ns",
            "range": "± 27678.079509103514"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5134787.200520833,
            "unit": "ns",
            "range": "± 13784.090657074625"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10118233.255208334,
            "unit": "ns",
            "range": "± 3993.4180755165903"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5164262.153645833,
            "unit": "ns",
            "range": "± 23230.553005740843"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10130190.083333334,
            "unit": "ns",
            "range": "± 29668.81126819388"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5119009.182291667,
            "unit": "ns",
            "range": "± 1829.1780714333236"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 2137030.1692708335,
            "unit": "ns",
            "range": "± 6709.6272902721075"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 4942781.684895833,
            "unit": "ns",
            "range": "± 18940.79475081822"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1123843.462890625,
            "unit": "ns",
            "range": "± 9759.684044352065"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1205464.0338541667,
            "unit": "ns",
            "range": "± 25025.65886868911"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1243473.455078125,
            "unit": "ns",
            "range": "± 22888.773026564504"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 4763439.123697917,
            "unit": "ns",
            "range": "± 108561.24028031944"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 3863395.640625,
            "unit": "ns",
            "range": "± 7418.519498317759"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 12975.022389729818,
            "unit": "ns",
            "range": "± 11.175284715386127"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 18510.756490071613,
            "unit": "ns",
            "range": "± 23.162664971770248"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 17774.49822998047,
            "unit": "ns",
            "range": "± 186.86522628508303"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 30131.144805908203,
            "unit": "ns",
            "range": "± 419.624430665809"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 24333.79916890462,
            "unit": "ns",
            "range": "± 77.35336788399803"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 42324.02970377604,
            "unit": "ns",
            "range": "± 28.948880812506207"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1285610.2884114583,
            "unit": "ns",
            "range": "± 16883.752237243385"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1869351.6861979167,
            "unit": "ns",
            "range": "± 25954.803169444807"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 1766835.1953125,
            "unit": "ns",
            "range": "± 4039.8506811907782"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3030913.4993489585,
            "unit": "ns",
            "range": "± 21932.753148094474"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2459184.1295572915,
            "unit": "ns",
            "range": "± 96363.36638109527"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4576738.78515625,
            "unit": "ns",
            "range": "± 19248.17978241785"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 12620088.994791666,
            "unit": "ns",
            "range": "± 379132.59696941846"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 17930364.052083332,
            "unit": "ns",
            "range": "± 252461.95827436048"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 17292754.166666668,
            "unit": "ns",
            "range": "± 185140.1970436503"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 29938062.510416668,
            "unit": "ns",
            "range": "± 341651.7059890223"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 23763804.604166668,
            "unit": "ns",
            "range": "± 266106.80500150996"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 42380045.48717948,
            "unit": "ns",
            "range": "± 444461.929704447"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "281e9b562511107f7dd52b55bbc285bb34a17ea7",
          "message": "Bump the dotnet-dependencies group with 7 updates (#778)\n\nBumps coverlet.collector from 10.1.0 to 10.1.1\nBumps Meziantou.Analyzer from 3.0.328 to 3.0.341\nBumps Microsoft.CodeAnalysis.CSharp from 5.9.0 to 5.12.0\nBumps microsoft.cst.devskim.cli from 1.0.100 to 1.0.103\nBumps nuget-license from 4.0.18 to 4.0.19\nBumps Wolfgang.Etl.Abstractions from 0.26.1 to 0.27.0\nBumps Wolfgang.Etl.TestKit from 0.26.1 to 0.27.0\n\n---\nupdated-dependencies:\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.341\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: microsoft.cst.devskim.cli\n  dependency-version: 1.0.103\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: nuget-license\n  dependency-version: 4.0.19\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.Abstractions\n  dependency-version: 0.27.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.27.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.27.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-17T15:33:01-05:00",
          "tree_id": "c36b3bd209eb08c46e34e6ecdf21f019dabd95a2",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/281e9b562511107f7dd52b55bbc285bb34a17ea7"
        },
        "date": 1794948305677,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10071857.8984375,
            "unit": "ns",
            "range": "± 9097.307028331219"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5147956.528645833,
            "unit": "ns",
            "range": "± 7079.682450626223"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10069505.1796875,
            "unit": "ns",
            "range": "± 4800.524753140804"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5176965.455729167,
            "unit": "ns",
            "range": "± 41788.71956247917"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10056043.447916666,
            "unit": "ns",
            "range": "± 3537.600021027361"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5138815.69140625,
            "unit": "ns",
            "range": "± 1762.3028505095435"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10071653.143229166,
            "unit": "ns",
            "range": "± 501.9630702646413"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5142699.415364583,
            "unit": "ns",
            "range": "± 3472.7104642521244"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10071459.286458334,
            "unit": "ns",
            "range": "± 2284.7942706003314"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5150736.80078125,
            "unit": "ns",
            "range": "± 6951.889766473237"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10066245.791666666,
            "unit": "ns",
            "range": "± 9366.924288190166"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5139865.278645833,
            "unit": "ns",
            "range": "± 5890.724434123956"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3134877.46875,
            "unit": "ns",
            "range": "± 13743.526146714288"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 8243331.828125,
            "unit": "ns",
            "range": "± 37489.11692777537"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1569858.3990885417,
            "unit": "ns",
            "range": "± 5152.873701538197"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1833466.4088541667,
            "unit": "ns",
            "range": "± 12817.819675639332"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1834557.6451822917,
            "unit": "ns",
            "range": "± 4889.241376212897"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 6010354.408854167,
            "unit": "ns",
            "range": "± 22425.20399302545"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 6164010.015625,
            "unit": "ns",
            "range": "± 38254.23943050379"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19072.618245442707,
            "unit": "ns",
            "range": "± 42.744383002800994"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22218.64338175456,
            "unit": "ns",
            "range": "± 90.32842340510562"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 26549.23910522461,
            "unit": "ns",
            "range": "± 150.77297533529352"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 35732.419677734375,
            "unit": "ns",
            "range": "± 279.5312826237358"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36881.95815022787,
            "unit": "ns",
            "range": "± 264.6093454968876"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 50943.86338297526,
            "unit": "ns",
            "range": "± 133.00677578481913"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1872535.8899739583,
            "unit": "ns",
            "range": "± 1448.3881326079327"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2144436.2057291665,
            "unit": "ns",
            "range": "± 16464.788587923023"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2586875.7838541665,
            "unit": "ns",
            "range": "± 831.4359952784027"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3422885.47265625,
            "unit": "ns",
            "range": "± 12145.58174606942"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3591473.29296875,
            "unit": "ns",
            "range": "± 37530.78027490662"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4957683.817708333,
            "unit": "ns",
            "range": "± 2733.624980132199"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18843239.604166668,
            "unit": "ns",
            "range": "± 171972.86634640867"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22271646.625,
            "unit": "ns",
            "range": "± 144831.2004601681"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26435971.791666668,
            "unit": "ns",
            "range": "± 74209.28069635261"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36441616.80952381,
            "unit": "ns",
            "range": "± 107255.4410828634"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 37003244.5,
            "unit": "ns",
            "range": "± 1019238.5614770666"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 50635013.03333333,
            "unit": "ns",
            "range": "± 914501.0652992451"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "99d056ec0f629468a3e0c4d5a6b051204cf7c49f",
          "message": "chore(deps): update Wolfgang.Etl.Abstractions and TestKit to 0.27.0 (#777)\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T12:27:53-05:00",
          "tree_id": "b2a2b3af24b8e1b4696e066f2be370ff796da151",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/99d056ec0f629468a3e0c4d5a6b051204cf7c49f"
        },
        "date": 1795023307548,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10070568.994791666,
            "unit": "ns",
            "range": "± 1373.7692107190571"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5144268.973958333,
            "unit": "ns",
            "range": "± 7163.532097158145"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10067860.640625,
            "unit": "ns",
            "range": "± 6733.4413970212245"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5138759.221354167,
            "unit": "ns",
            "range": "± 3448.8676224902792"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10063604.828125,
            "unit": "ns",
            "range": "± 6286.401259011919"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5143083.427083333,
            "unit": "ns",
            "range": "± 6587.005955911695"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10063519.005208334,
            "unit": "ns",
            "range": "± 6158.266692629679"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5145305.559895833,
            "unit": "ns",
            "range": "± 5970.9604861748785"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10086935.703125,
            "unit": "ns",
            "range": "± 10190.055166587455"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5138587.572916667,
            "unit": "ns",
            "range": "± 2980.127036791528"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10074041.890625,
            "unit": "ns",
            "range": "± 1493.9813814649976"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5151393.606770833,
            "unit": "ns",
            "range": "± 4262.607846448959"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3130959.8404947915,
            "unit": "ns",
            "range": "± 16039.408968693564"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 8626744.109375,
            "unit": "ns",
            "range": "± 16666.165203199034"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1656614.3248697917,
            "unit": "ns",
            "range": "± 28707.06008774627"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1852308.7825520833,
            "unit": "ns",
            "range": "± 7277.934488273254"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1804747.5162760417,
            "unit": "ns",
            "range": "± 23336.51447849793"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 6412358.197916667,
            "unit": "ns",
            "range": "± 2700.872662718126"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 6318732.072916667,
            "unit": "ns",
            "range": "± 53688.3747595651"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19063.26682027181,
            "unit": "ns",
            "range": "± 38.177108777676274"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21943.550537109375,
            "unit": "ns",
            "range": "± 103.46244049784936"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 25840.818288167316,
            "unit": "ns",
            "range": "± 44.64541482794046"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 37366.66676839193,
            "unit": "ns",
            "range": "± 51.40633777275873"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36316.6992594401,
            "unit": "ns",
            "range": "± 172.18436551150253"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 49992.27705891927,
            "unit": "ns",
            "range": "± 181.6249927860773"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1931813.1321614583,
            "unit": "ns",
            "range": "± 1799.5676087626553"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2123980.7955729165,
            "unit": "ns",
            "range": "± 3485.2454673811135"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2650755.9231770835,
            "unit": "ns",
            "range": "± 5191.984604636841"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3354676.6666666665,
            "unit": "ns",
            "range": "± 447.8111269553361"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3623587.181640625,
            "unit": "ns",
            "range": "± 12740.709482850181"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5487949.591145833,
            "unit": "ns",
            "range": "± 310261.0271333642"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18919228.458333332,
            "unit": "ns",
            "range": "± 24225.012309528553"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21370836.15625,
            "unit": "ns",
            "range": "± 180499.59268339115"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26400996.802083332,
            "unit": "ns",
            "range": "± 25956.445737288945"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 35379243.86666667,
            "unit": "ns",
            "range": "± 503896.13718353346"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 37167495.69047619,
            "unit": "ns",
            "range": "± 268051.83137046866"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 51073055.303030305,
            "unit": "ns",
            "range": "± 318937.1409995419"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d3f5ca5b12e90fd41b9dfea126da322e62f1fc4d",
          "message": "docs: cite the AssemblyVersion policy as ETL-Abstractions ADR-0015 (#782)\n\n* docs: cite the AssemblyVersion policy as ETL-Abstractions ADR-0015\n\nADR-0011 in ETL-Abstractions is the test-doubles packaging decision. The\nAssemblyVersion policy is recorded as ADR-0015 (ETL-Abstractions#989, merged).\nThe 0.7.0 CHANGELOG entry is release history and is left as written.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* docs: use the changelog fragment format\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T17:15:16-05:00",
          "tree_id": "19045c8355cb662a064d84c6b5d930a26cf0dadf",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/d3f5ca5b12e90fd41b9dfea126da322e62f1fc4d"
        },
        "date": 1795040502728,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10079195.744791666,
            "unit": "ns",
            "range": "± 6567.370538661084"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5172177.794270833,
            "unit": "ns",
            "range": "± 5249.279232147171"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10058684.513020834,
            "unit": "ns",
            "range": "± 2526.0131987012696"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5172556.6796875,
            "unit": "ns",
            "range": "± 1955.5852580122864"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10101040.109375,
            "unit": "ns",
            "range": "± 20272.8524689252"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5175464.268229167,
            "unit": "ns",
            "range": "± 7695.928310386869"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10117706.46875,
            "unit": "ns",
            "range": "± 1499.831155129298"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5164821.553385417,
            "unit": "ns",
            "range": "± 7224.769120046121"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10113944.830729166,
            "unit": "ns",
            "range": "± 7757.472912528072"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5171704.649739583,
            "unit": "ns",
            "range": "± 7305.0574505471395"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10113443.877604166,
            "unit": "ns",
            "range": "± 5082.893649116211"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5173534.82421875,
            "unit": "ns",
            "range": "± 7926.246480227563"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 2937917.0852864585,
            "unit": "ns",
            "range": "± 5451.317899594815"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 6203453.40625,
            "unit": "ns",
            "range": "± 36055.46881491683"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1473419.75,
            "unit": "ns",
            "range": "± 2641.75849556588"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1541054.1614583333,
            "unit": "ns",
            "range": "± 1958.4047356745525"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1540611.7115885417,
            "unit": "ns",
            "range": "± 8390.517154819128"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 5690409.623697917,
            "unit": "ns",
            "range": "± 2872.2135112883034"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 4893897.649739583,
            "unit": "ns",
            "range": "± 6126.104502915012"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 16273.29662068685,
            "unit": "ns",
            "range": "± 75.66219797764313"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22079.6645711263,
            "unit": "ns",
            "range": "± 58.70839660212175"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 22736.51875813802,
            "unit": "ns",
            "range": "± 28.18594267822686"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 34574.90846761068,
            "unit": "ns",
            "range": "± 45.138104008956525"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 30278.8999226888,
            "unit": "ns",
            "range": "± 53.28433985298605"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 49903.759785970055,
            "unit": "ns",
            "range": "± 75.70355540740614"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1680909.240234375,
            "unit": "ns",
            "range": "± 188.15101937355692"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2260703.0377604165,
            "unit": "ns",
            "range": "± 1258.806844208274"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2249733.5234375,
            "unit": "ns",
            "range": "± 3621.339340537383"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3449543.6979166665,
            "unit": "ns",
            "range": "± 192.1755803807067"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2997181.5553385415,
            "unit": "ns",
            "range": "± 7605.675711197549"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4727746.01953125,
            "unit": "ns",
            "range": "± 7895.8994605012695"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 16789323.177083332,
            "unit": "ns",
            "range": "± 27374.653286658784"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22035075.072916668,
            "unit": "ns",
            "range": "± 74105.83646263294"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 22686831.177083332,
            "unit": "ns",
            "range": "± 71556.16295693521"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 37987453.14285714,
            "unit": "ns",
            "range": "± 125729.59850638488"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 29841664.208333332,
            "unit": "ns",
            "range": "± 40053.63486153809"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 48325963.81818181,
            "unit": "ns",
            "range": "± 173199.213128423"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bf64d44de9a780378e994f81db7d13c1b76e06c",
          "message": "feat: implement ITransformWithCancellationAsync on every transformer (#784)\n\nAdds TransformAsync(items, token) to Where, Select, SelectMany, Skip, Take,\nSkipWhile, TakeWhile, Distinct, DistinctBy, Cast, OfType, Chunk,\nProgressReporting and Buffered, so the cancellation-aware Then overload\ncomposes real work and the token reaches the source.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-19T12:17:04-05:00",
          "tree_id": "548f2bdc80ab3514a8da5f12dbce25246352ee8d",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/7bf64d44de9a780378e994f81db7d13c1b76e06c"
        },
        "date": 1795109031348,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10086631.78125,
            "unit": "ns",
            "range": "± 3888.562993327506"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5180876.854166667,
            "unit": "ns",
            "range": "± 9667.118543665232"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10122625.442708334,
            "unit": "ns",
            "range": "± 2648.0774290782892"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5185743.694010417,
            "unit": "ns",
            "range": "± 11684.811529215476"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10087701.8671875,
            "unit": "ns",
            "range": "± 2062.6302525158867"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5181283.29296875,
            "unit": "ns",
            "range": "± 4099.242632535966"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10089024.466145834,
            "unit": "ns",
            "range": "± 4142.929879258926"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5184002.016927083,
            "unit": "ns",
            "range": "± 9609.83517332592"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10091235.9375,
            "unit": "ns",
            "range": "± 3063.297615081573"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5180573.755208333,
            "unit": "ns",
            "range": "± 3084.1430082730158"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10132671.526041666,
            "unit": "ns",
            "range": "± 7230.20553284625"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5185617.166666667,
            "unit": "ns",
            "range": "± 7206.395581902041"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3928049.9114583335,
            "unit": "ns",
            "range": "± 2297.9292520246104"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 8195980.432291667,
            "unit": "ns",
            "range": "± 2988.862724241233"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1921197.85546875,
            "unit": "ns",
            "range": "± 7056.490149595513"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1993785.5462239583,
            "unit": "ns",
            "range": "± 6616.654922843267"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 2023889.4283854167,
            "unit": "ns",
            "range": "± 5003.158492689838"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 6794086.733072917,
            "unit": "ns",
            "range": "± 2889.5655229036006"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 6399826.958333333,
            "unit": "ns",
            "range": "± 7153.829407529714"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 22276.547882080078,
            "unit": "ns",
            "range": "± 47.05776538921923"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 29958.24614461263,
            "unit": "ns",
            "range": "± 103.60920556686466"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 30093.368774414062,
            "unit": "ns",
            "range": "± 353.4467344457703"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 45674.278645833336,
            "unit": "ns",
            "range": "± 420.9618631491725"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 40397.598958333336,
            "unit": "ns",
            "range": "± 108.48834644081779"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 63864.2041422526,
            "unit": "ns",
            "range": "± 146.9612128164238"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 2101659.5065104165,
            "unit": "ns",
            "range": "± 10037.337436155869"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 3052298.1380208335,
            "unit": "ns",
            "range": "± 3629.84837931428"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 3019968.9557291665,
            "unit": "ns",
            "range": "± 37092.813480206045"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 4503791.989583333,
            "unit": "ns",
            "range": "± 3796.27339528277"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 4127502.5078125,
            "unit": "ns",
            "range": "± 53391.96764125135"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 6269428.502604167,
            "unit": "ns",
            "range": "± 5588.456165769914"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21151212.020833332,
            "unit": "ns",
            "range": "± 56386.24401512427"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 29885049.53125,
            "unit": "ns",
            "range": "± 155167.3709786084"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 31735325.791666668,
            "unit": "ns",
            "range": "± 33159.36251780543"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 45852372.96969697,
            "unit": "ns",
            "range": "± 84953.83993195761"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 40081672.41025641,
            "unit": "ns",
            "range": "± 21051.526049943797"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 63604025.083333336,
            "unit": "ns",
            "range": "± 47546.77218183647"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36542587f9ee1d414c738aad3e9211f0010b59b2",
          "message": "build(deps): Wolfgang.Etl.Abstractions and TestKit 0.27.0 -> 0.28.0 (#800)\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T08:44:27-05:00",
          "tree_id": "9710cd4076b324eba4a26af12e8cd0120d3ff8c9",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/36542587f9ee1d414c738aad3e9211f0010b59b2"
        },
        "date": 1795182832620,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10072927.145833334,
            "unit": "ns",
            "range": "± 19153.70163062134"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5144524.98046875,
            "unit": "ns",
            "range": "± 5310.1136730433645"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10120274.190104166,
            "unit": "ns",
            "range": "± 3074.295510967229"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5139909.002604167,
            "unit": "ns",
            "range": "± 2402.1453515679286"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10076409.609375,
            "unit": "ns",
            "range": "± 5602.903867050389"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5146576.391927083,
            "unit": "ns",
            "range": "± 903.0000346181306"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10064930.7421875,
            "unit": "ns",
            "range": "± 7206.495211366293"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5146575.598958333,
            "unit": "ns",
            "range": "± 7279.570549743455"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10075804.666666666,
            "unit": "ns",
            "range": "± 724.0126900307209"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5170719.369791667,
            "unit": "ns",
            "range": "± 40066.246731321764"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10122666.864583334,
            "unit": "ns",
            "range": "± 2956.720958221863"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5142900.442708333,
            "unit": "ns",
            "range": "± 1257.0398116098015"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3230528.7057291665,
            "unit": "ns",
            "range": "± 20369.515574843434"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 8695731.796875,
            "unit": "ns",
            "range": "± 83996.71311222523"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1628419.4479166667,
            "unit": "ns",
            "range": "± 3935.4656643307267"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1803151.59765625,
            "unit": "ns",
            "range": "± 6306.014262908585"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1813609.0384114583,
            "unit": "ns",
            "range": "± 17989.228825048736"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 5998252.779947917,
            "unit": "ns",
            "range": "± 60236.88879428461"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 6392679.643229167,
            "unit": "ns",
            "range": "± 75706.96036296179"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19519.545705159504,
            "unit": "ns",
            "range": "± 29.721918909830332"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21959.757049560547,
            "unit": "ns",
            "range": "± 106.43451813810893"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 27301.26547241211,
            "unit": "ns",
            "range": "± 134.05057545879373"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 35981.19921875,
            "unit": "ns",
            "range": "± 247.7330572533771"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 39125.90279134115,
            "unit": "ns",
            "range": "± 75.16668672316163"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 50295.67372639974,
            "unit": "ns",
            "range": "± 32.06577555525715"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1942005.5227864583,
            "unit": "ns",
            "range": "± 2395.6208766921345"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2226526.46875,
            "unit": "ns",
            "range": "± 45482.1646815595"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2617626.1328125,
            "unit": "ns",
            "range": "± 698.030903380778"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3510404.51171875,
            "unit": "ns",
            "range": "± 6039.563690303226"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3784836.7135416665,
            "unit": "ns",
            "range": "± 11135.493475960579"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5115338.7265625,
            "unit": "ns",
            "range": "± 138758.35186143726"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 19324995.104166668,
            "unit": "ns",
            "range": "± 151081.27864992546"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21328657.239583332,
            "unit": "ns",
            "range": "± 54175.39933856962"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26361806.520833332,
            "unit": "ns",
            "range": "± 113613.81061151961"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 34542818.55555555,
            "unit": "ns",
            "range": "± 715818.2043142173"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 38119989.23809524,
            "unit": "ns",
            "range": "± 47450.80017584792"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 51310589.13333333,
            "unit": "ns",
            "range": "± 522385.5057827534"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f2e3ad8bb7b2f60840b81edf102af5ae206888d",
          "message": "Release v0.9.0 — net11.0, cancellation-aware transformers, options overloads (#807)\n\n* release: v0.9.0\n\nMINOR bump (pre-1.0 minor line): new net11.0 target, ITransformWithCancellationAsync on every transformer, options/progress overloads, Abstractions 0.28.0. Distinct/DistinctBy optional-comparer signatures replaced by explicit overloads (binary-incompatible, source-compatible). Folds PublicAPI.Unshipped into Shipped. PackageValidationBaselineVersion left at 0.8.1 (post-deploy follow-up).\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci: re-fire PR event after adding no-changelog label\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T18:26:30-05:00",
          "tree_id": "5abc531550f524970685453c00e974dd379c08f2",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/5f2e3ad8bb7b2f60840b81edf102af5ae206888d"
        },
        "date": 1795477506427,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10084431.546875,
            "unit": "ns",
            "range": "± 2203.502182860967"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5133643.450520833,
            "unit": "ns",
            "range": "± 1764.3869616623822"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10082604.393229166,
            "unit": "ns",
            "range": "± 515.1794297212795"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5136633.06640625,
            "unit": "ns",
            "range": "± 4153.082826107644"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10088591.791666666,
            "unit": "ns",
            "range": "± 3005.7080048522585"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5139169.970052083,
            "unit": "ns",
            "range": "± 6504.702475691071"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10082515.2421875,
            "unit": "ns",
            "range": "± 1005.1089159197267"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5136738.8828125,
            "unit": "ns",
            "range": "± 3819.5657762440974"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10079666.140625,
            "unit": "ns",
            "range": "± 629.2935435976376"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5133963.434895833,
            "unit": "ns",
            "range": "± 1098.5977937567063"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10079553.864583334,
            "unit": "ns",
            "range": "± 1551.94618685"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5143613.231770833,
            "unit": "ns",
            "range": "± 18486.10268729144"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 2655903.56640625,
            "unit": "ns",
            "range": "± 4432.51909536174"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 6636293.091145833,
            "unit": "ns",
            "range": "± 45133.95470624972"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1292026.1953125,
            "unit": "ns",
            "range": "± 1771.6630107398125"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1398823.2486979167,
            "unit": "ns",
            "range": "± 7101.695883451319"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1470769.7858072917,
            "unit": "ns",
            "range": "± 5079.801904854571"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 4966787.920572917,
            "unit": "ns",
            "range": "± 11325.433736117022"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 4955753.665364583,
            "unit": "ns",
            "range": "± 36033.304831969086"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 14661.007598876953,
            "unit": "ns",
            "range": "± 105.98057982231198"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 16107.163986206055,
            "unit": "ns",
            "range": "± 79.99880319799438"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 20670.510920206707,
            "unit": "ns",
            "range": "± 67.08433702061522"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 28395.453847249348,
            "unit": "ns",
            "range": "± 480.2293679151189"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 31904.814107259113,
            "unit": "ns",
            "range": "± 72.15012406270236"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 40166.78905232748,
            "unit": "ns",
            "range": "± 114.93478495688936"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1386289.3671875,
            "unit": "ns",
            "range": "± 6663.311749121779"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1620838.0338541667,
            "unit": "ns",
            "range": "± 1653.6921815164233"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2067399.63671875,
            "unit": "ns",
            "range": "± 1449.5513665689462"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2711517.9752604165,
            "unit": "ns",
            "range": "± 5012.331886290956"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2804677.2565104165,
            "unit": "ns",
            "range": "± 2986.370031110111"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 3953366.1380208335,
            "unit": "ns",
            "range": "± 1647.2188291523669"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 13918295.526041666,
            "unit": "ns",
            "range": "± 95945.72089314181"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 15632051.572916666,
            "unit": "ns",
            "range": "± 22998.312323788305"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 20520208.34375,
            "unit": "ns",
            "range": "± 20770.299623482053"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 27549221.71875,
            "unit": "ns",
            "range": "± 28546.991692409963"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 28448895.979166668,
            "unit": "ns",
            "range": "± 116114.35583600876"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 39689558.64102564,
            "unit": "ns",
            "range": "± 86249.22599410464"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78acd0b57f8c1bad15674909d1e16ea5c72d4f03",
          "message": "chore(pack): advance PackageValidation baseline to 0.9.0 (#809)\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-24T12:27:21-05:00",
          "tree_id": "8c3cfaf938140688ed793d1e7ca9995dc77ef997",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/78acd0b57f8c1bad15674909d1e16ea5c72d4f03"
        },
        "date": 1795542395682,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10135712.677083334,
            "unit": "ns",
            "range": "± 1101.372413600756"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5142909.799479167,
            "unit": "ns",
            "range": "± 5921.146588819591"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10070781.098958334,
            "unit": "ns",
            "range": "± 3278.3741450220946"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5141009.84375,
            "unit": "ns",
            "range": "± 1123.096253017737"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10064101.794270834,
            "unit": "ns",
            "range": "± 7668.68686057846"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5144698.7734375,
            "unit": "ns",
            "range": "± 1973.3818361885583"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10069545.802083334,
            "unit": "ns",
            "range": "± 4712.375012157705"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5205276.638020833,
            "unit": "ns",
            "range": "± 69418.04504558821"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10064967.609375,
            "unit": "ns",
            "range": "± 8259.22623883188"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5137357.5234375,
            "unit": "ns",
            "range": "± 1567.785516257818"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10056706.354166666,
            "unit": "ns",
            "range": "± 3192.1654216507864"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5143881.682291667,
            "unit": "ns",
            "range": "± 4389.2804507974615"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3271166.0026041665,
            "unit": "ns",
            "range": "± 21069.783336480396"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 8548532.942708334,
            "unit": "ns",
            "range": "± 28675.778734633852"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1628616.4381510417,
            "unit": "ns",
            "range": "± 7688.454765675803"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1790643.8671875,
            "unit": "ns",
            "range": "± 4592.215150038322"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1893546.1002604167,
            "unit": "ns",
            "range": "± 19238.27091481325"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 5942193.067708333,
            "unit": "ns",
            "range": "± 1955.588117429156"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 6275409.958333333,
            "unit": "ns",
            "range": "± 35787.46516589748"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18896.337371826172,
            "unit": "ns",
            "range": "± 22.19943028185949"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22377.950892130535,
            "unit": "ns",
            "range": "± 158.69239688180957"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 27373.95004272461,
            "unit": "ns",
            "range": "± 87.45205970750116"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 36245.83848063151,
            "unit": "ns",
            "range": "± 270.74596207139354"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36665.491119384766,
            "unit": "ns",
            "range": "± 402.8369863376323"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 55899.420918782555,
            "unit": "ns",
            "range": "± 805.8497194567022"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1978039.2180989583,
            "unit": "ns",
            "range": "± 13715.59003354734"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2149947.7955729165,
            "unit": "ns",
            "range": "± 4390.480418601923"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2705244.78125,
            "unit": "ns",
            "range": "± 23973.655256978385"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3437845.8203125,
            "unit": "ns",
            "range": "± 7570.4096422098355"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3756929.9544270835,
            "unit": "ns",
            "range": "± 1751.1284332855325"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4982469.002604167,
            "unit": "ns",
            "range": "± 4606.757070429584"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 19111685.40625,
            "unit": "ns",
            "range": "± 125662.4942566389"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22305577.083333332,
            "unit": "ns",
            "range": "± 100684.16105722488"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26565831.15625,
            "unit": "ns",
            "range": "± 183046.13376581942"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36579872.88888889,
            "unit": "ns",
            "range": "± 2216609.883707891"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 36781757.28571429,
            "unit": "ns",
            "range": "± 22004.265277509672"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 50488491.96969697,
            "unit": "ns",
            "range": "± 465757.8680643189"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "952933f4af8c885dd8122a1222c0d0f5b3ebd557",
          "message": "build(examples): import the root Directory.Build.props (#816) (#827)\n\n* build(examples): import the root Directory.Build.props (#816)\n\nexamples/Directory.Build.props stopped MSBuild's walk up, so the three example\nprojects got no third-party analyzers, no TreatWarningsAsErrors, no\nEnforceCodeStyleInBuild and no BannedSymbols.txt, and the example-specific\nNoWarn list and .editorconfig section were dead configuration. Import the\nroot props first and keep the example settings on top.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* build(examples): declare the example records in a namespace (MA0047) (#816)\n\nWith the root props imported, InspectCode reports MA0047 (declare types in\nnamespaces) on the Order and Bucket records in two examples (alerts 1276,\n1277 on #827). A file with top-level statements cannot use a file-scoped\nnamespace, so each record sits in a block namespace named for its example.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T14:16:35-05:00",
          "tree_id": "d0b44d74ddcd574f173a3fb0a2e7e50a7ba6edb9",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/952933f4af8c885dd8122a1222c0d0f5b3ebd557"
        },
        "date": 1795893913800,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10121305.901041666,
            "unit": "ns",
            "range": "± 1736.8318256551852"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5180180.609375,
            "unit": "ns",
            "range": "± 4118.801274495012"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10107403.401041666,
            "unit": "ns",
            "range": "± 11168.577243941592"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5171366.26953125,
            "unit": "ns",
            "range": "± 9873.942068293574"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10105796.630208334,
            "unit": "ns",
            "range": "± 9151.276752068668"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5163077.015625,
            "unit": "ns",
            "range": "± 690.9704989858467"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10118610.838541666,
            "unit": "ns",
            "range": "± 2396.689543496121"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5180171.35546875,
            "unit": "ns",
            "range": "± 13872.208040217381"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10113616.794270834,
            "unit": "ns",
            "range": "± 2177.52410926246"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5175862.6953125,
            "unit": "ns",
            "range": "± 16870.964545351006"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10122225.885416666,
            "unit": "ns",
            "range": "± 1505.8771534564444"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5167649.088541667,
            "unit": "ns",
            "range": "± 229.57860677830357"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3067982.8313802085,
            "unit": "ns",
            "range": "± 5166.06852465876"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 5959735.325520833,
            "unit": "ns",
            "range": "± 45781.41089938951"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1505493.2828776042,
            "unit": "ns",
            "range": "± 897.2034900402105"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1523626.7132161458,
            "unit": "ns",
            "range": "± 407.01097473762866"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1566068.7340494792,
            "unit": "ns",
            "range": "± 11241.021473864552"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 5618111.087239583,
            "unit": "ns",
            "range": "± 6530.556327193519"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 5014762.115885417,
            "unit": "ns",
            "range": "± 2658.9009358733024"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 16361.766581217447,
            "unit": "ns",
            "range": "± 21.68466860954266"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22105.496775309246,
            "unit": "ns",
            "range": "± 34.90506521293038"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 23029.47769165039,
            "unit": "ns",
            "range": "± 23.883955739930794"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 34315.88877360026,
            "unit": "ns",
            "range": "± 210.08893599689495"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 31252.397379557293,
            "unit": "ns",
            "range": "± 127.01012143888488"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 48108.88014729818,
            "unit": "ns",
            "range": "± 89.88333186017232"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1645498.4892578125,
            "unit": "ns",
            "range": "± 6653.606633334404"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2196467.0677083335,
            "unit": "ns",
            "range": "± 15033.496675025064"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2311008.96484375,
            "unit": "ns",
            "range": "± 1578.4782363556094"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3370876.05859375,
            "unit": "ns",
            "range": "± 108.46418452346757"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3075954.5,
            "unit": "ns",
            "range": "± 3376.1759094876575"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5407902.270833333,
            "unit": "ns",
            "range": "± 7326.335911542225"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 16483642.916666666,
            "unit": "ns",
            "range": "± 39629.54580576004"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22040142.333333332,
            "unit": "ns",
            "range": "± 138789.17490964464"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 23942471.229166668,
            "unit": "ns",
            "range": "± 78271.34823797633"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 34028013.88888889,
            "unit": "ns",
            "range": "± 87226.1730232737"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 31588409.333333332,
            "unit": "ns",
            "range": "± 72621.70157465989"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 47728979.48484848,
            "unit": "ns",
            "range": "± 23094.542490862008"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "37a1af1d3fe9bdb0c17bf9d6c8efaf22d715240e",
          "message": "feat(package): add a package icon in the ETL family style (#830)\n\nAdds assets/icon.svg (512 viewBox, same #350D5E rounded tile, #E8D5F5\ninner border, purple node/pill palette and bold white caption as the\nETL-Json, ETL-Xml and ETL-FixedWidth icons) with 64/128/256/512 PNG\nrenders and an icon.ico, and packs assets/icon_256.png as the\nPackageIcon from the src csproj, the way the siblings do.\n\nCloses #820\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-30T17:41:55-05:00",
          "tree_id": "13be25217b78b2142ddb75dd78703af1d47567c0",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/37a1af1d3fe9bdb0c17bf9d6c8efaf22d715240e"
        },
        "date": 1796078834304,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10069785.3203125,
            "unit": "ns",
            "range": "± 1639.1654392275977"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5140664.6484375,
            "unit": "ns",
            "range": "± 4223.700503771147"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10073936.661458334,
            "unit": "ns",
            "range": "± 1167.9771891765904"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5139617.153645833,
            "unit": "ns",
            "range": "± 989.2734941172351"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10067751.302083334,
            "unit": "ns",
            "range": "± 9362.894125684259"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5142745.299479167,
            "unit": "ns",
            "range": "± 1189.103768746653"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10068734.890625,
            "unit": "ns",
            "range": "± 5043.149760573085"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5140179.0078125,
            "unit": "ns",
            "range": "± 483.7779384066256"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10061890.223958334,
            "unit": "ns",
            "range": "± 10233.560506882764"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5141767.911458333,
            "unit": "ns",
            "range": "± 2481.4505588213597"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10059937.463541666,
            "unit": "ns",
            "range": "± 5521.25009467888"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5134002.299479167,
            "unit": "ns",
            "range": "± 958.1546007999005"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3263143.5872395835,
            "unit": "ns",
            "range": "± 25568.582955744372"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 8870185.557291666,
            "unit": "ns",
            "range": "± 24337.956744725678"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1641532.1002604167,
            "unit": "ns",
            "range": "± 3542.156165253449"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1803785.26953125,
            "unit": "ns",
            "range": "± 7031.147619710633"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1838651.6022135417,
            "unit": "ns",
            "range": "± 12409.531922271144"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 5991274.341145833,
            "unit": "ns",
            "range": "± 4620.234043982527"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 6475713.471354167,
            "unit": "ns",
            "range": "± 19800.788813497787"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 19235.307006835938,
            "unit": "ns",
            "range": "± 55.48074662812208"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21975.627202351887,
            "unit": "ns",
            "range": "± 219.1355399846142"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 27144.765060424805,
            "unit": "ns",
            "range": "± 228.30324991560394"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 34283.7480875651,
            "unit": "ns",
            "range": "± 378.49151736922596"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 37262.103352864586,
            "unit": "ns",
            "range": "± 50.3885827179366"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 51271.17053222656,
            "unit": "ns",
            "range": "± 264.7988409378815"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1929160.201171875,
            "unit": "ns",
            "range": "± 13020.307358351278"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2161149.7799479165,
            "unit": "ns",
            "range": "± 13076.61893340776"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2724839.9283854165,
            "unit": "ns",
            "range": "± 12666.126530262289"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3546813.89453125,
            "unit": "ns",
            "range": "± 5039.67825174269"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3776154.9674479165,
            "unit": "ns",
            "range": "± 16374.023295503412"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5314186.497395833,
            "unit": "ns",
            "range": "± 2456.7465532762035"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 19650960.989583332,
            "unit": "ns",
            "range": "± 121336.66768969464"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22286701.864583332,
            "unit": "ns",
            "range": "± 200002.63423779927"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 26505473.666666668,
            "unit": "ns",
            "range": "± 50494.60416804195"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36508608.9047619,
            "unit": "ns",
            "range": "± 127422.8369055265"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 37920619.02564103,
            "unit": "ns",
            "range": "± 42507.907839756364"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 50755364.366666675,
            "unit": "ns",
            "range": "± 623599.3483981731"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "99612e4a15ea32c268103c6b999580544eb1bbb2",
          "message": "chore: update Etl.Abstractions/TestKit to 0.29.0 (#843)\n\nMoves every Wolfgang.Etl.Abstractions / ErrorPolicies / TestKit / TestKit.Xunit\nreference from 0.28.0 to 0.29.0 (published 2026-12-07), ahead of the next\nrelease, so Dependabot has nothing to bump. No source or test changes needed.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T17:43:56-05:00",
          "tree_id": "29b7c9ca1896e7f036a0f8c01854444ec47a02a6",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/99612e4a15ea32c268103c6b999580544eb1bbb2"
        },
        "date": 1796683928983,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10070966.348958334,
            "unit": "ns",
            "range": "± 7472.79141249843"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5139014.614583333,
            "unit": "ns",
            "range": "± 1655.897689945319"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10074214.380208334,
            "unit": "ns",
            "range": "± 5661.64054370087"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5141293.26953125,
            "unit": "ns",
            "range": "± 2485.7239925770014"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10076449.9375,
            "unit": "ns",
            "range": "± 5264.0359888440835"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5148216.177083333,
            "unit": "ns",
            "range": "± 16903.15492537694"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10077695.098958334,
            "unit": "ns",
            "range": "± 4033.6710764042778"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5153241.861979167,
            "unit": "ns",
            "range": "± 17366.33912618812"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10075467.830729166,
            "unit": "ns",
            "range": "± 2148.653422407252"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5149365.63671875,
            "unit": "ns",
            "range": "± 3271.742605004385"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10092602.872395834,
            "unit": "ns",
            "range": "± 30836.27630979282"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5147225.3046875,
            "unit": "ns",
            "range": "± 8446.110836561924"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3247419.55859375,
            "unit": "ns",
            "range": "± 897.5371127475205"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 7970795.510416667,
            "unit": "ns",
            "range": "± 96654.42795132933"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1636257.005859375,
            "unit": "ns",
            "range": "± 7807.9984346990595"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1751441.5611979167,
            "unit": "ns",
            "range": "± 18376.69401081909"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1849379.9654947917,
            "unit": "ns",
            "range": "± 3155.37551485055"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 6052974.994791667,
            "unit": "ns",
            "range": "± 128432.41486368563"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 6440694.231770833,
            "unit": "ns",
            "range": "± 28089.47898219166"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 20062.66633097331,
            "unit": "ns",
            "range": "± 158.97914479157862"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22210.029688517254,
            "unit": "ns",
            "range": "± 161.24574992795098"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 27419.42626953125,
            "unit": "ns",
            "range": "± 217.4113148604736"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 36686.31688435873,
            "unit": "ns",
            "range": "± 413.63248253098806"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 37437.80985514323,
            "unit": "ns",
            "range": "± 89.64366578678181"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 51016.78741455078,
            "unit": "ns",
            "range": "± 223.02224804266427"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1904773.28125,
            "unit": "ns",
            "range": "± 1743.6289978254986"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2157514.4205729165,
            "unit": "ns",
            "range": "± 13228.886900417152"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2722359.7239583335,
            "unit": "ns",
            "range": "± 3181.071812769371"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3530538.1041666665,
            "unit": "ns",
            "range": "± 13258.557087905841"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 4732622.75,
            "unit": "ns",
            "range": "± 12137.057777256578"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4981618.416666667,
            "unit": "ns",
            "range": "± 7120.526067395637"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 19271684.177083332,
            "unit": "ns",
            "range": "± 83884.91965419619"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21488321.302083332,
            "unit": "ns",
            "range": "± 9399.993497874939"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 27012094.09375,
            "unit": "ns",
            "range": "± 202501.48851421478"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 33811505.91111111,
            "unit": "ns",
            "range": "± 92770.10138009208"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 38962371.166666664,
            "unit": "ns",
            "range": "± 2841266.83035215"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 50245468.4,
            "unit": "ns",
            "range": "± 722049.31088803"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "563a490a1bd1d39f02b7598e3f934b2a5b080a20",
          "message": "chore(pack): advance PackageValidation baseline to 0.10.0 (#845)\n\n* chore(pack): advance PackageValidation baseline to 0.10.0\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks after perf-impact-acknowledged label\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T08:35:55-05:00",
          "tree_id": "9d91423b28b98666e2d29dc3f284294e567d71e2",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/563a490a1bd1d39f02b7598e3f934b2a5b080a20"
        },
        "date": 1796737376428,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10206643.776041666,
            "unit": "ns",
            "range": "± 104818.27558856651"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5164950.0546875,
            "unit": "ns",
            "range": "± 53286.028368372165"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10248642.760416666,
            "unit": "ns",
            "range": "± 219464.83355410772"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5123864.274739583,
            "unit": "ns",
            "range": "± 6902.9085234655495"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10300071.364583334,
            "unit": "ns",
            "range": "± 389696.7356463942"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5209767.127604167,
            "unit": "ns",
            "range": "± 51683.223636463365"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10237295.9609375,
            "unit": "ns",
            "range": "± 138939.6166138679"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5124157.373697917,
            "unit": "ns",
            "range": "± 6209.627436153744"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10110894.575520834,
            "unit": "ns",
            "range": "± 5568.674503476327"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5156988.432291667,
            "unit": "ns",
            "range": "± 8705.799029824948"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10119598.940104166,
            "unit": "ns",
            "range": "± 7017.8816442039"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5219412.942708333,
            "unit": "ns",
            "range": "± 78473.02708930735"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 2315233.6653645835,
            "unit": "ns",
            "range": "± 27183.803012823002"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 5151294.734375,
            "unit": "ns",
            "range": "± 24706.183485950784"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1151214.6090494792,
            "unit": "ns",
            "range": "± 54550.63100711303"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1198877.1953125,
            "unit": "ns",
            "range": "± 43552.00792991995"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1200899.39453125,
            "unit": "ns",
            "range": "± 2152.6730852431087"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 4686854.600260417,
            "unit": "ns",
            "range": "± 119677.9310446707"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 4168396.4557291665,
            "unit": "ns",
            "range": "± 27903.452984293457"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 13336.09814453125,
            "unit": "ns",
            "range": "± 64.29407689390682"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 19364.327982584637,
            "unit": "ns",
            "range": "± 350.415165392135"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 18429.541625976562,
            "unit": "ns",
            "range": "± 107.78953517161611"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 29232.398274739582,
            "unit": "ns",
            "range": "± 489.96495649006"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 24146.731491088867,
            "unit": "ns",
            "range": "± 57.264317051443186"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 41529.30090332031,
            "unit": "ns",
            "range": "± 806.1234354478689"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1286324.4990234375,
            "unit": "ns",
            "range": "± 13784.601291174198"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1821480.4065755208,
            "unit": "ns",
            "range": "± 22996.717061016498"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2074378.2272135417,
            "unit": "ns",
            "range": "± 3104.8197982940565"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2927792.65234375,
            "unit": "ns",
            "range": "± 45732.81761720006"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2525452.87109375,
            "unit": "ns",
            "range": "± 96600.112694473"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 3954932.8255208335,
            "unit": "ns",
            "range": "± 19784.453334555714"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 13096382.729166666,
            "unit": "ns",
            "range": "± 23612.81521986532"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18804090.854166668,
            "unit": "ns",
            "range": "± 101113.14752567618"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 18126471.354166668,
            "unit": "ns",
            "range": "± 52651.08842497285"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 29422520.541666668,
            "unit": "ns",
            "range": "± 623292.1158457713"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 25186378.020833332,
            "unit": "ns",
            "range": "± 103182.58342964266"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 40400984.94444445,
            "unit": "ns",
            "range": "± 1171837.0549602604"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc15f006f571185508f49c35e5d3a57a8d87910a",
          "message": "build(deps): bump analyzers and nuget-license (supersedes #853, part 2) (#856)\n\nProtected-file half of #853: Roslynator.Analyzers 5.1.0,\nMicrosoft.VisualStudio.Threading.Analyzers 18.13.4, Meziantou.Analyzer\n3.0.357 in Directory.Build.props; nuget-license 4.0.21 in dotnet-tools.json.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T08:48:13-05:00",
          "tree_id": "b1f21d42ae6add174a9136fa1669d76ce62b0728",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/bc15f006f571185508f49c35e5d3a57a8d87910a"
        },
        "date": 1797429259846,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10105011.6953125,
            "unit": "ns",
            "range": "± 1125.1502882471204"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5192478.385416667,
            "unit": "ns",
            "range": "± 1681.3677993032984"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10171473.098958334,
            "unit": "ns",
            "range": "± 721.56173166328"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5195512.234375,
            "unit": "ns",
            "range": "± 4421.916739416244"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10105137.177083334,
            "unit": "ns",
            "range": "± 779.6855151423466"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5188672.438802083,
            "unit": "ns",
            "range": "± 790.7250110184515"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10174228.151041666,
            "unit": "ns",
            "range": "± 6859.063135463383"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5191653.037760417,
            "unit": "ns",
            "range": "± 1631.1253919707917"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10170708.533854166,
            "unit": "ns",
            "range": "± 234.6625643862884"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5190208.75,
            "unit": "ns",
            "range": "± 6469.168888625347"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10103701.005208334,
            "unit": "ns",
            "range": "± 1071.0852453771283"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5205939.641927083,
            "unit": "ns",
            "range": "± 24262.14915446037"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 4131477.6705729165,
            "unit": "ns",
            "range": "± 10304.580146629525"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 7958614.453125,
            "unit": "ns",
            "range": "± 19272.57688046737"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 2021654.4140625,
            "unit": "ns",
            "range": "± 9062.011360773406"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 2040360.5970052083,
            "unit": "ns",
            "range": "± 3536.6859694780765"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 2092294.2740885417,
            "unit": "ns",
            "range": "± 2571.195304706008"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 6859498.505208333,
            "unit": "ns",
            "range": "± 38113.51403539566"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 6820535.518229167,
            "unit": "ns",
            "range": "± 21219.425569669274"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 23149.979461669922,
            "unit": "ns",
            "range": "± 101.89067340732811"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 31865.942830403645,
            "unit": "ns",
            "range": "± 104.78694766054186"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 32327.87255859375,
            "unit": "ns",
            "range": "± 137.20136125635324"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 48738.30495198568,
            "unit": "ns",
            "range": "± 3014.062023742391"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 42717.792317708336,
            "unit": "ns",
            "range": "± 71.80279054908362"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 67778.1172688802,
            "unit": "ns",
            "range": "± 187.86688766939932"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 2205035.9244791665,
            "unit": "ns",
            "range": "± 1544.817302315443"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 3037557.2174479165,
            "unit": "ns",
            "range": "± 4094.5517087829553"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 3099999.1171875,
            "unit": "ns",
            "range": "± 8053.570862619665"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 4737466.596354167,
            "unit": "ns",
            "range": "± 8715.18329768174"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 4147810.9869791665,
            "unit": "ns",
            "range": "± 2319.394885663168"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 6458280.486979167,
            "unit": "ns",
            "range": "± 47358.12524185902"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 22069536.791666668,
            "unit": "ns",
            "range": "± 32727.524239663275"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 31580238.166666668,
            "unit": "ns",
            "range": "± 67565.95981978269"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 31487288.291666668,
            "unit": "ns",
            "range": "± 38936.9365581893"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 47373888.303030305,
            "unit": "ns",
            "range": "± 52246.200960417955"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 41640680.416666664,
            "unit": "ns",
            "range": "± 67119.91472838618"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 65455355.125,
            "unit": "ns",
            "range": "± 462203.02846697887"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8a5fe804baa78bb2d97a3a03b4d733fd4f62f02a",
          "message": "fix: Tap(null) names onItem, not the transformer's callback parameter (#884)\n\nBoth Tap overloads passed onItem straight to ProgressReportingTransformer,\nwhose constructor guards it as 'callback'. Tap now guards onItem itself,\nand the null-delegate test asserts ParamName for every operator.\n\nCloses #862\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T08:37:21-05:00",
          "tree_id": "b4463724c9781d143cfb1988af92d5cdf627ba89",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/8a5fe804baa78bb2d97a3a03b4d733fd4f62f02a"
        },
        "date": 1797515101856,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10121984.565104166,
            "unit": "ns",
            "range": "± 5484.6502471513595"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5177145.91796875,
            "unit": "ns",
            "range": "± 3293.3817060163915"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10121301.317708334,
            "unit": "ns",
            "range": "± 45.41207898035179"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5180592.845052083,
            "unit": "ns",
            "range": "± 5886.050716202822"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10120909.815104166,
            "unit": "ns",
            "range": "± 458.9681857073935"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5177713.63671875,
            "unit": "ns",
            "range": "± 3093.6045475198584"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10121023.0703125,
            "unit": "ns",
            "range": "± 1253.6651381307743"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5181827.0625,
            "unit": "ns",
            "range": "± 1583.1187696693494"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10124353.934895834,
            "unit": "ns",
            "range": "± 1500.6301034421408"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5177679.678385417,
            "unit": "ns",
            "range": "± 3910.933615162477"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10122244.4921875,
            "unit": "ns",
            "range": "± 353.6661409547322"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5185078.522135417,
            "unit": "ns",
            "range": "± 2403.7041250605976"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 2960741.9381510415,
            "unit": "ns",
            "range": "± 785.677180755444"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 6440171.244791667,
            "unit": "ns",
            "range": "± 12793.662591309203"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1541790.5465494792,
            "unit": "ns",
            "range": "± 5516.873167691507"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1538273.7122395833,
            "unit": "ns",
            "range": "± 8814.110760477224"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1575430.775390625,
            "unit": "ns",
            "range": "± 4695.807131545387"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 5822546.1328125,
            "unit": "ns",
            "range": "± 10288.312054497817"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 5105567.046875,
            "unit": "ns",
            "range": "± 13465.59576427743"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 17223.23583984375,
            "unit": "ns",
            "range": "± 127.4971052224705"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 22324.97283935547,
            "unit": "ns",
            "range": "± 62.31222394689555"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 28108.719075520832,
            "unit": "ns",
            "range": "± 101.98536145084158"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 35255.078287760414,
            "unit": "ns",
            "range": "± 91.48409797189854"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 32126.804321289062,
            "unit": "ns",
            "range": "± 20.11907473294965"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 48695.165995279945,
            "unit": "ns",
            "range": "± 103.38909660278658"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1705373.2766927083,
            "unit": "ns",
            "range": "± 2650.7213833533115"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2267253.302734375,
            "unit": "ns",
            "range": "± 3770.465401339355"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2389721.3997395835,
            "unit": "ns",
            "range": "± 2443.4540252461093"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3415936.7467447915,
            "unit": "ns",
            "range": "± 5571.240007798299"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3098815.7981770835,
            "unit": "ns",
            "range": "± 1832.8212378671876"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4744761.015625,
            "unit": "ns",
            "range": "± 3920.750730125643"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 16246093.34375,
            "unit": "ns",
            "range": "± 18871.012949837368"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 21977532.96875,
            "unit": "ns",
            "range": "± 22528.134491323948"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 22917940.28125,
            "unit": "ns",
            "range": "± 126774.00314109729"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 34134623,
            "unit": "ns",
            "range": "± 51479.43169672547"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 31654585.125,
            "unit": "ns",
            "range": "± 25646.951077321064"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 47374207.06060606,
            "unit": "ns",
            "range": "± 260538.5805897965"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "659ee86910dcb685690104d09e32bf2336b34374",
          "message": "chore(scripts): remove audit-repos.ps1; say what Fix-BranchRuleset needs to repair (#899)\n\n- scripts/audit-repos.ps1 is a fleet sweep that needs\n  docs/repository-baseline.md (absent here), nothing in the repo calls\n  it, and upgrade.ps1 lists it as template-only, so the template sync\n  never updates or re-adds it.\n- Fix-BranchRuleset.ps1 can audit but exits before any repair because\n  Setup-BranchRuleset.ps1 is not in the repo. The two docs that point to\n  it now say so and how to get the missing script. Whether to restore\n  Setup-BranchRuleset.ps1 (repo-template's Fix script has since changed)\n  or drop the ruleset scripts from the repo is left to the owner, as\n  are the one-time bootstraps upgrade.ps1 also lists as template-only\n  (Setup-GitHubPages, Setup-Maintenance, upgrade.ps1, templates/), which\n  copilot-instructions.md still references.\n\nRefs #882\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T20:05:46-05:00",
          "tree_id": "0b8cb885e2d90176ce6981e5c6992c2219a504bb",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/659ee86910dcb685690104d09e32bf2336b34374"
        },
        "date": 1797556326833,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10071292.4765625,
            "unit": "ns",
            "range": "± 1038.0662010412152"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5155312.2890625,
            "unit": "ns",
            "range": "± 1839.7713252564406"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10070151.127604166,
            "unit": "ns",
            "range": "± 1680.915866347743"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5154663.734375,
            "unit": "ns",
            "range": "± 520.0079916119867"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10098601.356770834,
            "unit": "ns",
            "range": "± 1740.138988360369"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5155456.428385417,
            "unit": "ns",
            "range": "± 1073.668660555716"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10095231.286458334,
            "unit": "ns",
            "range": "± 857.9104216555983"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5153804.25,
            "unit": "ns",
            "range": "± 206.80793911656446"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10094286.403645834,
            "unit": "ns",
            "range": "± 3278.2088980391327"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5153052.963541667,
            "unit": "ns",
            "range": "± 892.0684929226381"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10099545.25,
            "unit": "ns",
            "range": "± 375.4106706406457"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5153542.572916667,
            "unit": "ns",
            "range": "± 1037.4224093943167"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3185376.8841145835,
            "unit": "ns",
            "range": "± 5107.903534424678"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 5700824.2265625,
            "unit": "ns",
            "range": "± 11460.778924055796"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1456660.2848307292,
            "unit": "ns",
            "range": "± 2075.586785581303"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1541798.8779296875,
            "unit": "ns",
            "range": "± 2651.1910453108467"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1650631.9801432292,
            "unit": "ns",
            "range": "± 78428.07201179586"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 4927534.48046875,
            "unit": "ns",
            "range": "± 6305.871866992676"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 4553220.669270833,
            "unit": "ns",
            "range": "± 32925.346915057526"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 15435.459228515625,
            "unit": "ns",
            "range": "± 48.16095480684974"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 20617.158650716145,
            "unit": "ns",
            "range": "± 24.455719166944025"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 21618.538940429688,
            "unit": "ns",
            "range": "± 39.09482083932082"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 31828.654418945312,
            "unit": "ns",
            "range": "± 63.589066796911105"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 28871.251251220703,
            "unit": "ns",
            "range": "± 28.074274479532853"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 45006.03688557943,
            "unit": "ns",
            "range": "± 35.217227669407265"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1527500.357421875,
            "unit": "ns",
            "range": "± 1886.5421376065735"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2101557.5807291665,
            "unit": "ns",
            "range": "± 175.63025252156697"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2215093.8522135415,
            "unit": "ns",
            "range": "± 379.70529426645857"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3156983.9921875,
            "unit": "ns",
            "range": "± 6861.067158173389"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2901376.49609375,
            "unit": "ns",
            "range": "± 11778.283402783065"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 4444460.848958333,
            "unit": "ns",
            "range": "± 1378.845706096776"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 15105254.661458334,
            "unit": "ns",
            "range": "± 57603.48833939894"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20327269.322916668,
            "unit": "ns",
            "range": "± 35999.01070776564"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 21511653.052083332,
            "unit": "ns",
            "range": "± 39260.202451634075"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 32108149.333333332,
            "unit": "ns",
            "range": "± 534560.9177329789"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 29050420,
            "unit": "ns",
            "range": "± 31211.01217273608"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 44504543.11111111,
            "unit": "ns",
            "range": "± 8244.690431292538"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d516e1fcfb2452fb9b04ec7edb72b10bf7cd58c",
          "message": "chore(pack): advance PackageValidation baseline to 0.10.1 (#928)\n\nv0.10.1 is published and the NuGet flatcontainer index lists it, so the\nnext release validates its API surface against what actually shipped.\nPublicAPI.Unshipped.txt is empty, so there is nothing to fold. Local\nRelease pack with the new baseline succeeded.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T15:55:19-05:00",
          "tree_id": "f5a75367401c3450719054993331a2afaf228294",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/7d516e1fcfb2452fb9b04ec7edb72b10bf7cd58c"
        },
        "date": 1797627800556,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10129695.7578125,
            "unit": "ns",
            "range": "± 3572.600534191347"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5167878.309895833,
            "unit": "ns",
            "range": "± 7144.758046027537"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10129251.59375,
            "unit": "ns",
            "range": "± 2508.5163402393946"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5163473.932291667,
            "unit": "ns",
            "range": "± 4763.8374519216"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10129104.6640625,
            "unit": "ns",
            "range": "± 1259.8488040368984"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5182840.7890625,
            "unit": "ns",
            "range": "± 13974.56489518821"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10127776.473958334,
            "unit": "ns",
            "range": "± 410.5307463926715"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5165989.649739583,
            "unit": "ns",
            "range": "± 6704.0341057892365"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10129064.859375,
            "unit": "ns",
            "range": "± 1298.1947032509522"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5174115.067708333,
            "unit": "ns",
            "range": "± 17655.775986485467"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10128695.734375,
            "unit": "ns",
            "range": "± 1748.8431631864041"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5164090.106770833,
            "unit": "ns",
            "range": "± 2102.5979389012327"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 3398436.7083333335,
            "unit": "ns",
            "range": "± 17079.130743417973"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 8852956.895833334,
            "unit": "ns",
            "range": "± 88732.01933644376"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1713118.0305989583,
            "unit": "ns",
            "range": "± 11319.338288049943"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1778314.6920572917,
            "unit": "ns",
            "range": "± 4439.6167966034345"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1817036.5983072917,
            "unit": "ns",
            "range": "± 2804.4357549731317"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 6394107.540364583,
            "unit": "ns",
            "range": "± 5351.807330977647"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 6475266.544270833,
            "unit": "ns",
            "range": "± 56538.995153287804"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 18334.937037150066,
            "unit": "ns",
            "range": "± 55.75918822015054"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 21054.63698832194,
            "unit": "ns",
            "range": "± 334.5769249440125"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 27655.648295084637,
            "unit": "ns",
            "range": "± 108.1337254149432"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 36837.080963134766,
            "unit": "ns",
            "range": "± 578.4511556824427"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 36628.939392089844,
            "unit": "ns",
            "range": "± 393.42119807775464"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 52356.82381184896,
            "unit": "ns",
            "range": "± 167.60886712843185"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1830489.31640625,
            "unit": "ns",
            "range": "± 5083.223123292783"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 2073181.9635416667,
            "unit": "ns",
            "range": "± 142.07917643233907"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 2650138.8541666665,
            "unit": "ns",
            "range": "± 4772.576499857918"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 3607560.22265625,
            "unit": "ns",
            "range": "± 5374.367863123707"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 3624596.5442708335,
            "unit": "ns",
            "range": "± 11662.974649996779"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 5185333.5703125,
            "unit": "ns",
            "range": "± 34884.94473478039"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18211916.114583332,
            "unit": "ns",
            "range": "± 11743.958462814064"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 20928624.427083332,
            "unit": "ns",
            "range": "± 119356.70177909704"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 27562145.78125,
            "unit": "ns",
            "range": "± 553961.1794218546"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 36478231.35714286,
            "unit": "ns",
            "range": "± 452695.51281828457"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 37096879.26190477,
            "unit": "ns",
            "range": "± 287156.919793211"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 49835020.9,
            "unit": "ns",
            "range": "± 343954.1881170242"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "299fb223fdff2a0ec74f4cf0668b02cb104d30a1",
          "message": "Bump the dotnet-dependencies group with 5 updates (#978)\n\nBumps dotnet-symbol from 10.0.750501 to 11.0.756701\nBumps jetbrains.resharper.globaltools from 2026.3.1 to 2026.3.2\nBumps Meziantou.Analyzer from 3.0.357 to 3.0.359\nBumps Wolfgang.Etl.Abstractions from 0.29.0 to 0.30.0\nBumps Wolfgang.Etl.TestKit from 0.29.0 to 0.30.0\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-symbol\n  dependency-version: 11.0.756701\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.359\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.Abstractions\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-23T21:21:16-05:00",
          "tree_id": "2a469fc23addc391c3275429e80bdcb48ea8d3df",
          "url": "https://github.com/Chris-Wolfgang/ETL-Transformers/commit/299fb223fdff2a0ec74f4cf0668b02cb104d30a1"
        },
        "date": 1798079925179,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 10138276.182291666,
            "unit": "ns",
            "range": "± 22485.356455192647"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1)",
            "value": 5157904.014322917,
            "unit": "ns",
            "range": "± 15721.635674517041"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 10170779.424479166,
            "unit": "ns",
            "range": "± 50315.33882316821"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8)",
            "value": 5155392.489583333,
            "unit": "ns",
            "range": "± 7405.069149543265"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 10188520.481770834,
            "unit": "ns",
            "range": "± 124493.09627606052"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 64)",
            "value": 5121891.39453125,
            "unit": "ns",
            "range": "± 3532.2689633634945"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 10157300.9375,
            "unit": "ns",
            "range": "± 53045.212031732466"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 256)",
            "value": 5122172.4765625,
            "unit": "ns",
            "range": "± 3356.1804041699656"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 10120161.828125,
            "unit": "ns",
            "range": "± 7859.423356073284"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 1024)",
            "value": 5155974.529947917,
            "unit": "ns",
            "range": "± 3708.2501475191125"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.NoBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 10126301.216145834,
            "unit": "ns",
            "range": "± 30010.01191493197"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.BufferedTransformerCapacityBenchmarks.WithBuffer(ItemCount: 100, SourceDelayMicroseconds: 50, SinkDelayMicroseconds: 50, Capacity: 8192)",
            "value": 5155323.78125,
            "unit": "ns",
            "range": "± 53819.00156940778"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Select",
            "value": 2290313.0052083335,
            "unit": "ns",
            "range": "± 35172.420361279255"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectMany",
            "value": 4473073.817708333,
            "unit": "ns",
            "range": "± 32470.320097760938"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Chunk",
            "value": 1110329.9446614583,
            "unit": "ns",
            "range": "± 57139.695439864074"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Distinct",
            "value": 1146824.1015625,
            "unit": "ns",
            "range": "± 4497.034800455691"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.DistinctBy",
            "value": 1187815.8785807292,
            "unit": "ns",
            "range": "± 20806.083881804807"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.Throttle",
            "value": 4464000.162760417,
            "unit": "ns",
            "range": "± 46934.92536931703"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.OperatorThroughputBenchmarks.SelectWithSkipPolicy",
            "value": 4091807.83203125,
            "unit": "ns",
            "range": "± 44720.00962581019"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.1)",
            "value": 13268.994761149088,
            "unit": "ns",
            "range": "± 486.5771735555943"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.1)",
            "value": 17847.165435791016,
            "unit": "ns",
            "range": "± 140.28942177624694"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.5)",
            "value": 17804.425404866535,
            "unit": "ns",
            "range": "± 268.2899319577605"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.5)",
            "value": 28926.39286295573,
            "unit": "ns",
            "range": "± 124.11563235847545"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000, PassRate: 0.9)",
            "value": 24484.643829345703,
            "unit": "ns",
            "range": "± 207.73921384167383"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000, PassRate: 0.9)",
            "value": 38518.75075276693,
            "unit": "ns",
            "range": "± 384.5984830188791"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.1)",
            "value": 1301568.3697916667,
            "unit": "ns",
            "range": "± 4185.662538540431"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.1)",
            "value": 1791170.7076822917,
            "unit": "ns",
            "range": "± 26429.65944654338"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.5)",
            "value": 1792634.6917317708,
            "unit": "ns",
            "range": "± 10866.18931268233"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.5)",
            "value": 2803694.033203125,
            "unit": "ns",
            "range": "± 42038.576610577635"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 100000, PassRate: 0.9)",
            "value": 2424407.4759114585,
            "unit": "ns",
            "range": "± 24883.392993817597"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 100000, PassRate: 0.9)",
            "value": 3853289.8307291665,
            "unit": "ns",
            "range": "± 34837.723213001234"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.1)",
            "value": 12613291.505208334,
            "unit": "ns",
            "range": "± 125994.07865500511"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.1)",
            "value": 18055589.166666668,
            "unit": "ns",
            "range": "± 267695.96720063366"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.5)",
            "value": 18244772.46875,
            "unit": "ns",
            "range": "± 35872.49294222034"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.5)",
            "value": 28669286.09375,
            "unit": "ns",
            "range": "± 171458.82269371455"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.Lightweight(ItemCount: 1000000, PassRate: 0.9)",
            "value": 26697609.520833332,
            "unit": "ns",
            "range": "± 3445117.723629783"
          },
          {
            "name": "Wolfgang.Etl.Transformers.Benchmarks.WhereBenchmarks.WithBase(ItemCount: 1000000, PassRate: 0.9)",
            "value": 39211130.384615384,
            "unit": "ns",
            "range": "± 166089.76121777607"
          }
        ]
      }
    ]
  }
}