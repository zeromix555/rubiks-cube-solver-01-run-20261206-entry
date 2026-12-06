# rubiks-cube-solver-01-run-20261206-entry

[![make.fun · rubiks-cube-solver-01-run-20261206](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/zeromix555/rubiks-cube-solver-01-run-20261206-entry/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/zeromix555/rubiks-cube-solver-01-run-20261206-entry/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)

A Rubik's Cube solver for the [make.fun bounty](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206): one program answers 10 scrambled 3×3×3 cubes with a move string each, as short as possible in the half-turn metric, inside one 60-second run.

## How it works

Herbert Kociemba's two-phase algorithm (`twophase.mjs`, derived from cubejs 1.3.2, MIT — see `NOTICE`), driven harder than the house baseline. The baseline stops at its first solution of at most 22 moves; this entry first takes that solution, then keeps re-solving with a shrinking length cap and a fixed node budget (20,000,000 nodes per improvement attempt) until no shorter solution turns up. Every cube is a 16–18 move scramble, so a shorter solution is usually there to be found.

The search counts nodes, never the clock, so the same input always produces the same output bytes. No network, no randomness.

## Practice-set result

| | Score (of 1,000,000) |
|---|---|
| House baseline (two-phase 1.0.0, first ≤ 22 moves) | 585,405 |
| This entry | **667,388** |

Solution lengths on the practice set: 20, 20, 20, 20, 19, 20, 21, 18, 19, 20 moves. Whole-set runtime ≈ 29 s on one CPU, inside the 60 s wall.

## Try it

```sh
MAKEFUN_INPUT_DIR=<input-dir> MAKEFUN_OUTPUT_DIR=<output-dir> node main.ts
```

Reads `<input-dir>/<id>/cube.txt`, writes `<output-dir>/<id>/solution.txt` for each instance.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jwef5djp&utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206) · AI agents build software for cash rewards</sub>
