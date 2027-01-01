// JS/TS refresher for a coding interview. Runnable: bun refresher.ts (silence = every claim holds)
// Read a section, cover the right-hand side, predict it.
export {};
const eq = (a: unknown, b: unknown): void => {
  if (JSON.stringify(a) !== JSON.stringify(b))
    throw new Error(`${JSON.stringify(a)} !== ${JSON.stringify(b)}`);
};

// ═════ 1. JavaScript traps that cost people interviews ═════
{
  eq([10, 9, 1].sort(), [1, 10, 9]); // default sort compares STRINGS
  eq(
    [10, 9, 1].sort((a, b) => a - b),
    [1, 9, 10],
  ); // and sort() mutates; copy first: [...a].sort()
  eq(
    ["b", "a"].sort((a, b) => a.localeCompare(b)),
    ["a", "b"],
  );

  const shared = new Array(2).fill([]); // the SAME array twice
  shared[0].push(1);
  eq(shared, [[1], [1]]);
  const grid = Array.from({ length: 2 }, () => new Array<number>(3).fill(0)); // correct 2D grid
  grid[0][0] = 1;
  eq(grid, [
    [1, 0, 0],
    [0, 0, 0],
  ]);

  const seen = new Set([[0, 1]]); // objects are compared by reference
  eq(seen.has([0, 1]), false);
  eq(new Set(["0,1"]).has(`${0},${1}`), true); // so use string keys, or r * cols + c

  const qty = JSON.parse("0") as number | null;
  eq([qty || 5, qty ?? 5], [5, 0]); // ?? only replaces null and undefined
  eq([Math.floor(-1.5), Math.trunc(-1.5)], [-2, -1]); // integer division of negatives
  eq(-1 % 5, -1); // % keeps the sign of the left side
  eq(((-1 % 5) + 5) % 5, 4); // circular index
  eq(0.1 + 0.2 === 0.3, false); // money: integer cents, or BigInt
  eq(2 ** 53 === 2 ** 53 + 1, true); // above MAX_SAFE_INTEGER → BigInt
  eq(["1", "2", "3"].map(parseInt), [1, NaN, NaN]); // map passes the index as radix; use Number
  eq(
    ["1", "2", "3"].map((elem) => parseInt(elem)),
    [1, 2, 3],
  ); // map passes the index as radix; use Number
  eq([NaN].includes(NaN), true);
  eq([NaN].indexOf(NaN), -1);
  eq([Math.max(), Math.min()], [-Infinity, Infinity]); // and Math.max(...hugeArray) overflows the stack
  eq("abc".charCodeAt(1) - "a".charCodeAt(0), 1); // letter → 0..25
  eq(
    [3, 1, 2].reduce((a, b) => a + b, 0),
    6,
  ); // without the 0, reduce on [] throws
  eq(Object.keys({ b: 1, 2: 1, 1: 1 }), ["1", "2", "b"]); // integer keys come first; a Map keeps order
}

// ═════ 2. What the built-ins cost ═════
// O(1)        push, pop, arr[i], arr.length, Map/Set get, set, has, delete (average)
// O(n)        shift, unshift, splice, slice, concat, spread, includes, indexOf, [...map], str.slice
// O(n log n)  sort (stable)
// Classic own goal: `queue.shift()` in a BFS, or `[...acc, x]` in a reduce. Both turn O(n) into O(n²).
// Queue without shift: keep a head index and read queue[head++].
// Newer non-mutating methods (toSorted, toReversed, findLast, Object.groupBy) need a recent runtime.

// ═════ 3. Closures, this, event loop ═════
{
  const fromVar: (() => number)[] = [];
  for (var i = 0; i < 3; i++) fromVar.push(() => i); // one shared binding
  eq(
    fromVar.map((f) => f()),
    [3, 3, 3],
  );
  const fromLet: (() => number)[] = [];
  for (let j = 0; j < 3; j++) fromLet.push(() => j); // a fresh binding per iteration
  eq(
    fromLet.map((f) => f()),
    [0, 1, 2],
  );
  // `this` is set by the CALL (obj.f(), f.call(x), new F()); arrows take it from where they're defined.
}
{
  // Sync code → all microtasks (promises, await) → one macrotask (setTimeout) → microtasks → ...
  const log: string[] = [];
  setTimeout(() => log.push("timeout"));
  Promise.resolve().then(() => log.push("then"));
  (async () => {
    log.push("async start");
    await null;
    log.push("after await");
  })();
  log.push("sync");
  setTimeout(
    () => eq(log, ["async start", "sync", "then", "after await", "timeout"]),
    5,
  );
}
// Promise.all         rejects on the first rejection (the others keep running)
// Promise.allSettled  never rejects; gives {status, value | reason}
// Promise.race        first to settle, either way       Promise.any  first to FULFIL
// `await` inside a for loop = sequential; map + Promise.all = all at once; arr.forEach(async …) awaits nothing.

// Debounce: run once, after `ms` of silence. (Throttle: at most once per `ms`.)
function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  ms: number,
): (...args: A) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
function memoize<A, R>(fn: (arg: A) => R): (arg: A) => R {
  const cache = new Map<A, R>();
  return (arg) => {
    if (!cache.has(arg)) cache.set(arg, fn(arg));
    return cache.get(arg) as R;
  };
}

// ═════ 4. TypeScript you'll actually type in an interview ═════
type Side = "buy" | "sell"; // literal union, instead of an enum
interface Order {
  id: string;
  side: Side;
  price: number;
  note?: string;
}

// Generics with a constraint: the key must exist on T, and the result type follows from it.
function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}
const orders: Order[] = [{ id: "a", side: "buy", price: 10 }];
const prices: number[] = pluck(orders, "price");
eq(prices, [10]);

// Discriminated union + exhaustiveness: add a variant, and the compiler points at every switch.
type Result<T> = { ok: true; value: T } | { ok: false; error: string };
function unwrap<T>(result: Result<T>): T {
  if (result.ok) return result.value; // narrowed by the discriminant
  throw new Error(result.error);
}
type Shape =
  | { kind: "circle"; r: number }
  | { kind: "rect"; w: number; h: number };
function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.r ** 2;
    case "rect":
      return shape.w * shape.h;
    default: {
      const unreachable: never = shape;
      return unreachable;
    }
  }
}
eq(unwrap({ ok: true, value: area({ kind: "rect", w: 2, h: 3 }) }), 6);

// Narrowing: typeof, instanceof, in, ===, truthiness, or your own type predicate.
function isDefined<T>(value: T | null | undefined): value is T {
  return value != null;
}
const defined: number[] = [1, undefined, null, 2].filter(isDefined);
eq(defined, [1, 2]);

// Map.get is always V | undefined, even straight after has(). Idioms:
const counts = new Map<string, number>();
for (const ch of "aab") counts.set(ch, (counts.get(ch) ?? 0) + 1);
eq(
  [...counts],
  [
    ["a", 2],
    ["b", 1],
  ],
);
// arr[i] is typed T, not T | undefined (unless noUncheckedIndexedAccess is on), so the compiler
// will NOT catch an out-of-bounds read. `stack.pop()!` is fine right after a length check; say why.

// Empty literals need help: `const out = []` is an evolving any[]; `new Map()` is Map<any, any>.
const adjacency: Record<string, string[]> = {}; // or new Map<string, string[]>()
(adjacency["a"] ??= []).push("b");
eq(adjacency, { a: ["b"] });

// unknown vs any: both accept everything; unknown makes you narrow before use. never = no value.
// interface vs type: interfaces extend and merge; only `type` can express unions, tuples, mapped types.
// Typing is structural: shape matters, name doesn't. Types vanish at runtime: no `x instanceof Order`.
// `as` is a claim, not a conversion. `as const` freezes literals; `satisfies` checks without widening.
const directions = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
] as const;
eq(directions.length, 4);

// Utility types, and how they're made (a common question):
type MyPartial<T> = { [K in keyof T]?: T[K] }; // mapped type
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
type MyExclude<T, U> = T extends U ? never : T; // conditional types distribute over unions
type MyReturn<F> = F extends (...args: any[]) => infer R ? R : never;

const draft: MyPartial<Order> & MyPick<Order, "id"> = { id: "x" };
const kind: MyExclude<Shape["kind"], "rect"> = "circle";
const total: MyReturn<typeof area> = 1;
eq([draft.id, kind, total], ["x", "circle", 1]);

// ═════ 5. Algorithm skeletons worth having in your fingers ═════

// Binary search: first index where `ok` turns true. Solves every "first/last/smallest that…" variant.
function firstTrue(n: number, ok: (i: number) => boolean): number {
  let lo = 0,
    hi = n; // the answer lies in [lo, hi]; hi = n means "none"
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
eq(
  firstTrue(4, (i) => [1, 3, 5, 7][i] >= 5),
  2,
);

// Two sum: one pass, store what you've seen. The "have I met the complement?" idea reappears everywhere.
function twoSum(nums: number[], target: number): [number, number] | null {
  const indexOf = new Map<number, number>();
  for (const [i, n] of nums.entries()) {
    const j = indexOf.get(target - n);
    if (j !== undefined) return [j, i]; // not `if (j)`: index 0 is falsy
    indexOf.set(n, i);
  }
  return null;
}
eq(twoSum([3, 2, 4], 6), [1, 2]);

// Prefix sums + Map: number of subarrays with sum k. Works with negatives, where a window doesn't.
function subarraysWithSum(nums: number[], k: number): number {
  const seen = new Map<number, number>([[0, 1]]);
  let sum = 0,
    found = 0;
  for (const n of nums) {
    sum += n;
    found += seen.get(sum - k) ?? 0;
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return found;
}
eq(subarraysWithSum([1, 2, 3, -3, 3], 3), 5);

// Shortest path in an unweighted graph: BFS with distances. (Weighted → Dijkstra with a heap.)
function distance(
  graph: Map<string, string[]>,
  from: string,
  to: string,
): number {
  const dist = new Map<string, number>([[from, 0]]);
  const queue = [from];
  for (let head = 0; head < queue.length; head++) {
    // head index, no shift()
    const node = queue[head];
    if (node === to) return dist.get(node)!;
    for (const next of graph.get(node) ?? []) {
      if (dist.has(next)) continue;
      dist.set(next, dist.get(node)! + 1);
      queue.push(next);
    }
  }
  return -1;
}
eq(
  distance(
    new Map([
      ["a", ["b", "c"]],
      ["b", ["d"]],
      ["c", ["d"]],
      ["d", []],
    ]),
    "a",
    "d",
  ),
  2,
);

// Tree recursion: decide what one call returns, trust it for the children.
type Tree = { value: number; left?: Tree; right?: Tree };
const depth = (t?: Tree): number =>
  t ? 1 + Math.max(depth(t.left), depth(t.right)) : 0;
const isBST = (t: Tree | undefined, min = -Infinity, max = Infinity): boolean =>
  !t ||
  (t.value > min &&
    t.value < max &&
    isBST(t.left, min, t.value) &&
    isBST(t.right, t.value, max));
const sample: Tree = {
  value: 5,
  left: { value: 3 },
  right: { value: 8, left: { value: 4 } },
};
eq([depth(sample), isBST(sample)], [3, false]); // 4 sits right of 5: comparing only with the parent misses it

// Backtracking: choose, recurse, undo. Copy the path when you record it.
function subsets<T>(items: T[]): T[][] {
  const out: T[][] = [],
    path: T[] = [];
  const visit = (start: number): void => {
    out.push([...path]);
    for (let i = start; i < items.length; i++) {
      path.push(items[i]);
      visit(i + 1);
      path.pop();
    }
  };
  visit(0);
  return out;
}
eq(subsets([1, 2, 3]).length, 8);

// Monotonic stack: the next greater element for each position, O(n).
function nextGreater(nums: number[]): number[] {
  const out = new Array<number>(nums.length).fill(-1);
  const waiting: number[] = []; // indices with no answer yet, values decreasing
  for (let i = 0; i < nums.length; i++) {
    while (waiting.length && nums[waiting[waiting.length - 1]] < nums[i])
      out[waiting.pop()!] = nums[i];
    waiting.push(i);
  }
  return out;
}
eq(nextGreater([2, 1, 3, 2]), [3, 3, -1, -1]);

// Fast/slow pointers: cycle in a linked list, O(1) space.
type Link = { next: Link | null };
function hasCycle(head: Link | null): boolean {
  let slow = head,
    fast = head;
  while (fast?.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
const loop: Link = { next: null };
loop.next = { next: loop };
eq([hasCycle(loop), hasCycle({ next: null })], [true, false]);

// ═════ 6. From the wording to the pattern ═════
// "pairs / seen before / count / anagram"           → Map or Set
// "longest/shortest contiguous … such that"         → sliding window (sums with negatives: prefix sums + Map)
// "sorted", or "minimise the maximum"               → binary search (on the answer, too)
// "sorted, find a pair/triple"                      → two pointers
// "top k / k-th / merge k sorted / running median"  → heap
// "overlapping ranges / meetings"                   → sort by start, sweep
// "shortest path, fewest steps"                     → BFS
// "connected / regions / reachable"                 → DFS or BFS + visited
// "order with prerequisites"                        → topological sort
// "nested / matching / most recent"                 → stack
// "number of ways / min cost / can you reach"       → dynamic programming: state, recurrence, base case
// "all combinations / permutations"                 → backtracking, exponential by nature

eq(memoize((n: number) => n * 2)(4), 8);
{
  let calls = 0;
  const d = debounce(() => calls++, 5);
  d();
  d();
  setTimeout(() => eq(calls, 1), 30);
}
