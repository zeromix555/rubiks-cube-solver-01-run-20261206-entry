// Rubik's Cube solver for make.fun's rubiks-cube-solver-01-run-20261206.
//
// Strategy: Herbert Kociemba's two-phase algorithm (the kit's twophase.mjs,
// derived from cubejs 1.3.2, MIT — see NOTICE), driven harder than the house
// baseline. The baseline stops at its first solution of at most 22 moves;
// this entry first takes that solution, then keeps re-solving with a
// shrinking length cap and a fixed node budget until no shorter solution
// turns up. Every cube is a 16–18 move scramble, so a shorter solution is
// usually there to be found; on the kit's practice set this scores 667,388
// against the house baseline's 585,405.
//
// Determinism: the search counts nodes, never the clock. The same input
// always produces the same output bytes. No network, no environment reads
// beyond the harness's input/output directories, no randomness.
//
// Budget: node counts are fixed per cube (20,000,000 per improvement
// attempt), so the whole 10-cube set finishes in ~30 s on one CPU, inside
// the 60 s wall. Table construction (~1 s) happens once.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

/** Search nodes spent on one improvement attempt for one cube. */
const NODES_PER_ATTEMPT = 20000000;
/** The baseline's length cap: first solution of at most this many moves. */
const FIRST_MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();

for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);

  // First solution, as the house baseline answers it.
  let best = solve(cube, { maxLength: FIRST_MAX_LENGTH, first: true }).moves;

  // Keep asking for one move shorter until the node budget finds nothing.
  // solve() returns null when nothing fits the cap, so `best` always holds
  // the shortest solution found so far.
  while (best !== null) {
    const shorter = solve(cube, { maxLength: best.length - 1, nodes: NODES_PER_ATTEMPT, first: false }).moves;
    if (shorter === null || shorter.length >= best.length) break;
    best = shorter;
  }

  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (best ?? []).map(moveName).join(' ') + '\n');
}
