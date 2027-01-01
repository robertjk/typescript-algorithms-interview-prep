import type { TreeNode } from "../types/tree-node";

// 10 ★ Values of a binary tree level by level, left to right. Empty tree → [].
export function levelOrder<T>(root: TreeNode<T> | null): T[][] {
  // O(n) time, O(width) space.
  // Say: "I swap whole levels instead of calling shift(), which is O(n) on an array."
  const levels: T[][] = [];
  let level: TreeNode<T>[] = root ? [root] : [];

  while (level.length > 0) {
    levels.push(level.map((node) => node.value));
    const next: TreeNode<T>[] = [];

    for (const { left, right } of level) {
      if (left) {
        next.push(left);
      }

      if (right) {
        next.push(right);
      }
    }

    level = next;
  }

  return levels;
}
