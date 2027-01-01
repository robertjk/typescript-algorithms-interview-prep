// 1 ★ Group items by a computed key, keeping original order inside each group.
//   groupBy([1,2,3,4], n => n % 2 ? "odd" : "even") → Map { odd → [1,3], even → [2,4] }
//
// Solution complexity: O(n)
export function groupBy<T, K>(
  items: readonly T[],
  keyOf: (item: T) => K,
): Map<K, T[]> {
  return items.reduce((groups, item) => {
    const itemKey = keyOf(item);
    if (groups.has(itemKey)) {
      groups.get(itemKey)!.push(item);
    } else {
      groups.set(itemKey, [item]);
    }
    return groups;
  }, new Map<K, T[]>());
}
