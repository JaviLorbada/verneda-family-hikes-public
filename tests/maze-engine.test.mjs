import assert from "node:assert/strict";
import test from "node:test";
import {
  createTrailMaze,
  difficultySettings,
  findMazePath,
  mazeDifficulties,
  mazeDistances,
  pointKey,
  traceMazeCorridor,
  validateTrailMaze,
} from "../app/trail-quest/maze-engine.ts";

const routeIds = [
  "sant-maurici-ratera",
  "artiga",
  "molieres",
  "carlac",
  "aigues",
  "clot-os",
  "naut-villages",
  "seven-lakes",
  "mina-victoria",
  "castiero",
  "porcingles",
  "saut-pish",
  "bassa-oles",
  "camin-reiau",
  "dera-cascada",
  "amitges",
  "gerber",
  "estany-llong",
];

test("all 54 route and difficulty mazes are solvable and safe", () => {
  assert.equal(routeIds.length, 18);

  for (const difficulty of mazeDifficulties) {
    const settings = difficultySettings[difficulty];
    const signatures = new Set();
    const lengths = [];

    routeIds.forEach((routeId, routeIndex) => {
      const maze = createTrailMaze(routeId, difficulty, routeIndex);
      const errors = validateTrailMaze(maze);
      assert.deepEqual(errors, [], `${routeId} · ${difficulty}: ${errors.join(", ")}`);
      assert.equal(maze.width, settings.size);
      assert.equal(maze.height, settings.size);
      assert.ok(maze.discoveries.size >= 5 && maze.discoveries.size <= 7);
      assert.equal(maze.checkpoints.length, maze.discoveries.size);
      assert.ok(maze.traps.size >= settings.minTraps, `${routeId} · ${difficulty} needs enough playful traps`);
      assert.ok(maze.traps.size <= settings.maxTraps);
      assert.ok(maze.solution.length >= settings.minSolution, `${routeId} · ${difficulty} path is too short`);

      const startKey = pointKey(maze.start);
      const endKey = pointKey(maze.end);
      assert.deepEqual(findMazePath(maze.path, startKey, endKey), maze.solution);
      assert.equal(mazeDistances(maze.path, startKey).size, maze.path.size, `${routeId} · ${difficulty} contains unreachable trail`);

      const solutionSet = new Set(maze.solution);
      for (const discoveryKey of maze.discoveries.keys()) assert.ok(solutionSet.has(discoveryKey));
      for (const trapKey of maze.traps.keys()) assert.ok(!solutionSet.has(trapKey));

      signatures.add([...maze.path].sort().join("|"));
      lengths.push(maze.solution.length);
    });

    assert.equal(signatures.size, routeIds.length, `${difficulty} mazes must have genuinely different topology`);
    const earlyAverage = lengths.slice(0, 6).reduce((sum, value) => sum + value, 0) / 6;
    const lateAverage = lengths.slice(-6).reduce((sum, value) => sum + value, 0) / 6;
    assert.ok(lateAverage > earlyAverage, `${difficulty} should grow harder across the route set`);
  }
});

test("the first route is a gentle introduction at the default difficulty", () => {
  const first = createTrailMaze(routeIds[0], "adventurer", 0);
  const later = routeIds.slice(-6).map((routeId, offset) => createTrailMaze(routeId, "adventurer", routeIds.length - 6 + offset));
  const laterAverage = later.reduce((sum, maze) => sum + maze.solution.length, 0) / later.length;

  assert.equal(first.traps.size, difficultySettings.adventurer.minTraps);
  assert.equal(first.loops, Math.max(0, difficultySettings.adventurer.minLoops - 1));
  assert.equal(first.width, 13);
  assert.equal(first.discoveries.size, 7);
  assert.ok(first.solution.length < laterAverage);
});

test("one direction follows a corridor and stops at the next decision", () => {
  const path = new Set(["0,1", "1,1", "2,1", "3,1", "3,2", "3,3"]);

  assert.deepEqual(traceMazeCorridor(path, { x: 0, y: 1 }, "right"), [
    { x: 1, y: 1 },
    { x: 2, y: 1 },
    { x: 3, y: 1 },
  ]);
  assert.deepEqual(traceMazeCorridor(path, { x: 3, y: 1 }, "down"), [
    { x: 3, y: 2 },
    { x: 3, y: 3 },
  ]);
  assert.deepEqual(traceMazeCorridor(path, { x: 0, y: 1 }, "up"), []);
});

test("corridor movement stops early for discoveries and traps", () => {
  const path = new Set(["0,0", "1,0", "2,0", "3,0", "4,0"]);

  assert.deepEqual(traceMazeCorridor(path, { x: 0, y: 0 }, "right", new Set(["2,0"])), [
    { x: 1, y: 0 },
    { x: 2, y: 0 },
  ]);
});
