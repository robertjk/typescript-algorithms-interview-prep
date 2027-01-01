// 17 ★ Async map with at most `limit` calls in flight. Results keep the input order.
//   Reject as soon as one call rejects.
export async function mapLimit<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  const results = new Array(items.length).fill(undefined);
  let nextItemIdx = 0;
  let itemsExecuting = 0;

  async function executeItem(
    itemIdx: number,
    resolve: (value: R[]) => void,
    reject: (reason?: any) => void,
  ) {
    itemsExecuting += 1;
    nextItemIdx += 1;
    try {
      const result = await fn(items[itemIdx]);
      results[itemIdx] = result;
      itemsExecuting -= 1;

      if (nextItemIdx < items.length) {
        executeItem(nextItemIdx, resolve, reject);
      } else {
        if (itemsExecuting === 0) {
          resolve(results);
        }
      }
    } catch (error) {
      reject(error);
    }
  }

  return new Promise((resolve, reject) => {
    if (items.length === 0) {
      resolve([]);
    }

    while (nextItemIdx < limit && nextItemIdx < items.length) {
      // Icreases nextItemIdx
      executeItem(nextItemIdx, resolve, reject);
    }
  });
}
