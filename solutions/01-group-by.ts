// 1 ★ Group items by a computed key, keeping original order inside each group.
//   groupBy([1,2,3,4], n => n % 2 ? "odd" : "even") → Map { odd → [1,3], even → [2,4] }
export function groupBy<T, K>(
  items: readonly T[],
  keyOf: (item: T) => K,
): Map<K, T[]> {
  // O(n) time, O(n) space.
  // Say: "Map rather than an object: any key type, no prototype keys, guaranteed insertion order."
  const groups = new Map<K, T[]>();

  for (const item of items) {
    const key = keyOf(item);
    const group = groups.get(key);

    if (group) {
      group.push(item);
    } else {
      groups.set(key, [item]);
    }
  }

  return groups;
}
