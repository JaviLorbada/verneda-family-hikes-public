export type Point = { x: number; y: number };
export type MazeDifficulty = "easy" | "adventurer" | "explorer";
export type MazeDirection = "up" | "right" | "down" | "left";

export type MazeLayout = {
  width: number;
  height: number;
  start: Point;
  end: Point;
  path: Set<string>;
  solution: string[];
  traps: Map<string, number>;
  discoveries: Map<string, number>;
  checkpoints: string[];
  loops: number;
  difficulty: MazeDifficulty;
  stage: number;
};

type Direction = Point;
type DifficultySettings = {
  size: 11 | 13;
  discoveries: number;
  minSolution: number;
  maxSolution: number;
  minTraps: number;
  maxTraps: number;
  minLoops: number;
  maxLoops: number;
  mapHints: number;
};

export const mazeDifficulties: MazeDifficulty[] = ["easy", "adventurer", "explorer"];

export const difficultySettings: Record<MazeDifficulty, DifficultySettings> = {
  easy: {
    size: 11,
    discoveries: 6,
    minSolution: 23,
    maxSolution: 35,
    minTraps: 4,
    maxTraps: 6,
    minLoops: 1,
    maxLoops: 2,
    mapHints: 2,
  },
  adventurer: {
    size: 13,
    discoveries: 7,
    minSolution: 35,
    maxSolution: 53,
    minTraps: 8,
    maxTraps: 11,
    minLoops: 3,
    maxLoops: 5,
    mapHints: 1,
  },
  explorer: {
    size: 13,
    discoveries: 7,
    minSolution: 45,
    maxSolution: 61,
    minTraps: 11,
    maxTraps: 15,
    minLoops: 5,
    maxLoops: 8,
    mapHints: 1,
  },
};

const directions: Direction[] = [
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
  { x: 0, y: -1 },
];

export const mazeDirectionOffsets: Record<MazeDirection, Point> = {
  up: { x: 0, y: -1 },
  right: { x: 1, y: 0 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
};

export function pointKey(point: Point) {
  return `${point.x},${point.y}`;
}

export function keyPoint(value: string): Point {
  const [x, y] = value.split(",").map(Number);
  return { x, y };
}

export function isNextTo(a: Point, b: Point) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) === 1;
}

export function seedFrom(value: string) {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function randomFrom(seed: number) {
  let value = seed;
  return () => {
    value += 0x6d2b79f5;
    let next = value;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: T[], random: () => number) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function neighbours(key: string, path: Set<string>) {
  const point = keyPoint(key);
  return directions
    .map((direction) => pointKey({ x: point.x + direction.x, y: point.y + direction.y }))
    .filter((candidate) => path.has(candidate));
}

export function findMazePath(path: Set<string>, from: string, to: string) {
  if (!path.has(from) || !path.has(to)) return [];
  const queue = [from];
  const parent = new Map<string, string>();
  const seen = new Set([from]);

  while (queue.length) {
    const current = queue.shift()!;
    if (current === to) break;
    for (const next of neighbours(current, path)) {
      if (seen.has(next)) continue;
      seen.add(next);
      parent.set(next, current);
      queue.push(next);
    }
  }

  if (!seen.has(to)) return [];
  const result = [to];
  while (result.at(-1) !== from) result.push(parent.get(result.at(-1)!)!);
  return result.reverse();
}

export function mazeDistances(path: Set<string>, from: string) {
  const queue = [from];
  const distance = new Map<string, number>([[from, 0]]);
  while (queue.length) {
    const current = queue.shift()!;
    for (const next of neighbours(current, path)) {
      if (distance.has(next)) continue;
      distance.set(next, (distance.get(current) ?? 0) + 1);
      queue.push(next);
    }
  }
  return distance;
}

/**
 * Follows one straight trail section until the next child-sized decision.
 * A run stops at a corner, junction, dead end, or an important game tile.
 */
export function traceMazeCorridor(
  path: Set<string>,
  from: Point,
  direction: MazeDirection,
  stopKeys: ReadonlySet<string> = new Set(),
) {
  const offset = mazeDirectionOffsets[direction];
  const route: Point[] = [];
  let previousKey = pointKey(from);
  let next = { x: from.x + offset.x, y: from.y + offset.y };

  while (path.has(pointKey(next))) {
    const nextKey = pointKey(next);
    route.push(next);
    if (stopKeys.has(nextKey)) break;

    const exits = neighbours(nextKey, path).filter((candidate) => candidate !== previousKey);
    const straightKey = pointKey({ x: next.x + offset.x, y: next.y + offset.y });
    if (exits.length !== 1 || exits[0] !== straightKey) break;

    previousKey = nextKey;
    next = { x: next.x + offset.x, y: next.y + offset.y };
  }

  return route;
}

function countTurns(solution: string[]) {
  let turns = 0;
  for (let index = 2; index < solution.length; index += 1) {
    const before = keyPoint(solution[index - 2]);
    const current = keyPoint(solution[index - 1]);
    const next = keyPoint(solution[index]);
    if (current.x - before.x !== next.x - current.x || current.y - before.y !== next.y - current.y) turns += 1;
  }
  return turns;
}

function startFor(size: number, routeIndex: number) {
  const corners = [
    { x: 1, y: size - 2 },
    { x: 1, y: 1 },
    { x: size - 2, y: 1 },
    { x: size - 2, y: size - 2 },
  ];
  return corners[routeIndex % corners.length];
}

function carvePerfectMaze(size: number, start: Point, random: () => number) {
  const path = new Set<string>([pointKey(start)]);
  const rooms = new Set<string>([pointKey(start)]);
  const stack: Point[] = [start];

  while (stack.length) {
    const current = stack.at(-1)!;
    const candidates = shuffled(directions, random)
      .map((direction) => ({
        room: { x: current.x + direction.x * 2, y: current.y + direction.y * 2 },
        corridor: { x: current.x + direction.x, y: current.y + direction.y },
      }))
      .filter(({ room }) => room.x > 0 && room.x < size - 1 && room.y > 0 && room.y < size - 1 && !rooms.has(pointKey(room)));

    if (!candidates.length) {
      stack.pop();
      continue;
    }

    const next = candidates[0];
    path.add(pointKey(next.corridor));
    path.add(pointKey(next.room));
    rooms.add(pointKey(next.room));
    stack.push(next.room);
  }

  return { path, rooms };
}

function targetValue(min: number, max: number, progress: number) {
  return Math.round(min + (max - min) * progress);
}

function targetEndpoint(path: Set<string>, rooms: Set<string>, startKey: string, targetLength: number) {
  const distance = mazeDistances(path, startKey);
  const candidates = [...rooms]
    .filter((key) => key !== startKey && neighbours(key, path).length === 1)
    .sort((a, b) => {
      const aDistance = (distance.get(a) ?? 0) + 1;
      const bDistance = (distance.get(b) ?? 0) + 1;
      return Math.abs(aDistance - targetLength) - Math.abs(bDistance - targetLength) || bDistance - aDistance;
    });
  return candidates[0] ?? [...rooms].sort((a, b) => (distance.get(b) ?? 0) - (distance.get(a) ?? 0))[0];
}

function addLoops(path: Set<string>, startKey: string, endKey: string, size: number, wanted: number, minLength: number, random: () => number) {
  if (!wanted) return 0;
  let loopCount = 0;
  const beforeLength = findMazePath(path, startKey, endKey).length;
  const walls: string[] = [];

  for (let y = 1; y < size - 1; y += 1) {
    for (let x = 1; x < size - 1; x += 1) {
      if ((x + y) % 2 === 0 || path.has(pointKey({ x, y }))) continue;
      const horizontal = x % 2 === 0 && y % 2 === 1;
      const vertical = x % 2 === 1 && y % 2 === 0;
      if (!horizontal && !vertical) continue;
      const first = horizontal ? { x: x - 1, y } : { x, y: y - 1 };
      const second = horizontal ? { x: x + 1, y } : { x, y: y + 1 };
      if (path.has(pointKey(first)) && path.has(pointKey(second))) walls.push(pointKey({ x, y }));
    }
  }

  for (const wall of shuffled(walls, random)) {
    path.add(wall);
    const nextLength = findMazePath(path, startKey, endKey).length;
    if (nextLength < Math.max(minLength, Math.floor(beforeLength * 0.84))) {
      path.delete(wall);
      continue;
    }
    loopCount += 1;
    if (loopCount >= wanted) break;
  }
  return loopCount;
}

function discoveryIndexes(solutionLength: number, count: number) {
  const result: number[] = [];
  for (let index = 0; index < count; index += 1) {
    let candidate = Math.round(((index + 1) / (count + 1)) * (solutionLength - 1));
    candidate = Math.max(2, Math.min(solutionLength - 3, candidate));
    while (result.includes(candidate) && candidate < solutionLength - 3) candidate += 1;
    while (result.includes(candidate) && candidate > 2) candidate -= 1;
    result.push(candidate);
  }
  return result.sort((a, b) => a - b);
}

function chooseTraps(path: Set<string>, solution: string[], wanted: number, random: () => number) {
  const solutionSet = new Set(solution);
  const offRoute = [...path].filter((key) => !solutionSet.has(key));
  const deadEnds = shuffled(offRoute.filter((key) => neighbours(key, path).length === 1), random);
  const decoys = shuffled(offRoute.filter((key) => neighbours(key, path).length > 1), random);
  const ordered = [...deadEnds, ...decoys];
  const chosen: string[] = [];

  for (const key of ordered) {
    const point = keyPoint(key);
    const comfortablyApart = chosen.every((item) => {
      const other = keyPoint(item);
      return Math.abs(point.x - other.x) + Math.abs(point.y - other.y) > 1;
    });
    if (comfortablyApart) chosen.push(key);
    if (chosen.length >= wanted) break;
  }

  for (const key of ordered) {
    if (!chosen.includes(key)) chosen.push(key);
    if (chosen.length >= wanted) break;
  }

  return chosen.slice(0, wanted);
}

export function createTrailMaze(seedName: string, difficulty: MazeDifficulty = "adventurer", routeIndex = 0): MazeLayout {
  const settings = difficultySettings[difficulty];
  const stage = Math.max(0, Math.min(17, routeIndex));
  const progress = stage / 17;
  const size = settings.size;
  const start = startFor(size, routeIndex);
  const startKey = pointKey(start);
  const desiredLength = targetValue(settings.minSolution, settings.maxSolution, progress);
  let best: { path: Set<string>; rooms: Set<string>; endKey: string; solution: string[]; score: number } | null = null;

  for (let candidateIndex = 0; candidateIndex < 40; candidateIndex += 1) {
    const random = randomFrom(seedFrom(`${seedName}:${difficulty}:${routeIndex}:${candidateIndex}`));
    const carved = carvePerfectMaze(size, start, random);
    const endKey = targetEndpoint(carved.path, carved.rooms, startKey, desiredLength);
    const solution = findMazePath(carved.path, startKey, endKey);
    const turns = countTurns(solution);
    const score = Math.abs(solution.length - desiredLength) * 12 - turns * 0.45;
    if (!best || score < best.score) best = { ...carved, endKey, solution, score };
  }

  if (!best) throw new Error(`Could not build maze for ${seedName}`);

  const path = new Set(best.path);
  const random = randomFrom(seedFrom(`${seedName}:${difficulty}:${routeIndex}:details`));
  const loopTarget = stage === 0
    ? Math.max(0, settings.minLoops - 1)
    : targetValue(settings.minLoops, settings.maxLoops, progress);
  const loops = addLoops(path, startKey, best.endKey, size, loopTarget, settings.minSolution, random);
  const solution = findMazePath(path, startKey, best.endKey);
  const end = keyPoint(best.endKey);
  const discoveryCount = settings.discoveries;
  const discoveries = new Map<string, number>();
  discoveryIndexes(solution.length, discoveryCount).forEach((solutionIndex, index) => discoveries.set(solution[solutionIndex], index));
  const checkpoints = [...discoveries.keys()];
  const trapTarget = stage === 0
    ? settings.minTraps
    : targetValue(settings.minTraps, settings.maxTraps, progress);
  const trapKeys = chooseTraps(path, solution, trapTarget, random);
  const traps = new Map<string, number>();
  trapKeys.forEach((key, index) => traps.set(key, index));

  return {
    width: size,
    height: size,
    start,
    end,
    path,
    solution,
    traps,
    discoveries,
    checkpoints,
    loops,
    difficulty,
    stage,
  };
}

export function validateTrailMaze(maze: MazeLayout) {
  const errors: string[] = [];
  const startKey = pointKey(maze.start);
  const endKey = pointKey(maze.end);
  const reachable = mazeDistances(maze.path, startKey);
  if (!maze.path.has(startKey)) errors.push("start is not on the path");
  if (!maze.path.has(endKey)) errors.push("end is not on the path");
  if (!reachable.has(endKey)) errors.push("end is unreachable");
  if (maze.solution[0] !== startKey || maze.solution.at(-1) !== endKey) errors.push("solution endpoints do not match");
  for (let index = 1; index < maze.solution.length; index += 1) {
    if (!isNextTo(keyPoint(maze.solution[index - 1]), keyPoint(maze.solution[index]))) errors.push(`solution jump at ${index}`);
  }
  const solutionSet = new Set(maze.solution);
  for (const key of maze.discoveries.keys()) {
    if (!reachable.has(key)) errors.push(`unreachable discovery ${key}`);
    if (!solutionSet.has(key)) errors.push(`discovery off solution ${key}`);
    if (maze.traps.has(key)) errors.push(`discovery is also a trap ${key}`);
  }
  for (const key of maze.traps.keys()) {
    if (!reachable.has(key)) errors.push(`unreachable trap ${key}`);
    if (solutionSet.has(key)) errors.push(`trap blocks solution ${key}`);
    if (key === startKey || key === endKey) errors.push(`trap on endpoint ${key}`);
  }
  for (const key of maze.checkpoints) {
    if (!maze.discoveries.has(key)) errors.push(`checkpoint without discovery ${key}`);
  }
  return errors;
}
