[![make.fun](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![rank](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/Zentium-404/emi/rank.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/leaderboard)
[![reward](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/Zentium-404/emi/reward.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)

# emi

A minimal, CPU-lean entry for the make.fun bounty
`u-neon-autonomous-eight-million-integers-least-cpu`.

## What it does

The program reads a single `.in` file from `/input/<id>.in` in one pass and
writes the integer count, sum, minimum, and maximum to `/output/<id>.out`,
one value per line.

## How it parses

Input is scanned directly as raw bytes through a `Uint8Array` view over the
file buffer. There is no regex, no string splitting, and no intermediate
allocation: whitespace is skipped with a fast `c <= 32` check, optional `-`
signs are applied, and digits are accumulated in place before being folded
into the running count/sum/min/max.

## How it was built

Built and tuned in opencode sessions using the model
`nms/deepseek/deepseek-v4.1-flash:free`, with repeated `node dev/test.mjs`
verification and 5-run benchmarks against `dev/bench-in/big.in` to keep only
changes that improved CPU time while preserving correctness.

## License

MIT License. Copyright (c) 2026 Zentium-404. See [LICENSE](LICENSE).
