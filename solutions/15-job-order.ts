// 15  Jobs with dependencies: [job, dependsOn]. Return a valid order, or null if there's a cycle.
//   (["a","b","c"], [["a","b"],["b","c"]]) → ["c","b","a"]
export function jobOrder(
  jobs: readonly string[],
  deps: readonly [job: string, dependsOn: string][],
): string[] | null {
  // Topological sort (Kahn). O(V + E) time and space.
  // A cycle leaves jobs whose in-degree never reaches 0, so the output comes out short.
  const pending = new Map<string, number>(jobs.map((job) => [job, 0]));
  const dependents = new Map<string, string[]>(jobs.map((job) => [job, []]));

  for (const [job, dependsOn] of deps) {
    pending.set(job, pending.get(job)! + 1);
    dependents.get(dependsOn)!.push(job);
  }

  const order = jobs.filter((job) => pending.get(job) === 0);

  // `order` doubles as the queue
  for (let i = 0; i < order.length; i++) {
    for (const job of dependents.get(order[i])!) {
      const left = pending.get(job)! - 1;
      pending.set(job, left);

      if (left === 0) {
        order.push(job);
      }
    }
  }

  return order.length === jobs.length ? order : null;
}
