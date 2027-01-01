// 17 ★ Async map with at most `limit` calls in flight. Results keep the input order.
//   Reject as soon as one call rejects.
export async function mapLimit<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  // `limit` workers pull from one shared index. Safe without locks: JS runs each worker
  // uninterrupted between awaits, so `next++` can't race.
  // On a rejection the caller hears at once, but the other workers keep going. Real code would add
  // a stop flag or an AbortSignal; offer that unprompted.
  // Trap: processing in chunks of `limit` is NOT this; each chunk waits for its slowest call.
  const results = new Array<R>(items.length);
  let next = 0;
  const worker = async (): Promise<void> => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker),
  );

  return results;
}
