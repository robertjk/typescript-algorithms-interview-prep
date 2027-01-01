import type { TreeNode } from "../types/tree-node";

type Queue<T> = TreeNode<T>[];

// 10 ★ Values of a binary tree level by level, left to right. Empty tree → [].
//
// Time complexity: O(n)
// Space complexity: O(n)
export function levelOrder<T>(root: TreeNode<T> | null): T[][] {
  const values: T[][] = [];

  let queue: Queue<T> = root ? [root] : [];
  let nextQueue: Queue<T> = [];
  while (queue.length > 0) {
    const valuesRow = [];
    for (const current of queue) {
      valuesRow.push(current.value);
      if (current.left) {
        nextQueue.push(current.left);
      }
      if (current.right) {
        nextQueue.push(current.right);
      }
    }
    if (valuesRow.length > 0) {
      values.push(valuesRow);
    }
    queue = nextQueue;
    nextQueue = [];
  }

  return values;
}
