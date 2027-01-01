// 15 Jobs with dependencies: [job, dependsOn]
// Return a valid order, or null if there's a cycle.
// (["a","b","c"], [["a","b"],["b","c"]]) → ["c","b","a"]
//
// Time complexity: O(V + E)
// Space complexity: O(V + E)
// V - number of jobs
// E - number of dependencies ((job1, job2) pairs)
export function jobOrder(
  jobs: readonly string[],
  deps: readonly [job: string, dependsOn: string][],
): string[] | null {
  const dependencies = new Map<string, Set<string>>();
  const dependsOn = new Map<string, Set<string>>();

  for (const job of jobs) {
    dependencies.set(job, new Set());
    dependsOn.set(job, new Set());
  }
  for (const [job, dependency] of deps) {
    dependencies.get(job)!.add(dependency);
    dependsOn.get(dependency)!.add(job);
  }

  const resultOrder: string[] = [];
  const jobsWithZeroDeps = jobs.filter(
    (job) => dependencies.get(job)!.size === 0,
  );
  while (jobsWithZeroDeps.length > 0) {
    const currentJob = jobsWithZeroDeps.pop()!;
    resultOrder.push(currentJob);

    const dependOnCurrentJob = dependsOn.get(currentJob)!;
    for (const jobWhichDependsOnCurrent of dependOnCurrentJob) {
      const itsDependencies = dependencies.get(jobWhichDependsOnCurrent)!;
      itsDependencies.delete(currentJob);
      if (itsDependencies.size === 0) {
        jobsWithZeroDeps.push(jobWhichDependsOnCurrent);
      }
    }
  }

  return resultOrder.length === jobs.length ? resultOrder : null;
}
