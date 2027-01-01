export interface TreeNode<T> {
  value: T;
  left: TreeNode<T> | null;
  right: TreeNode<T> | null;
}

export const tree = <T>(
  value: T,
  left: TreeNode<T> | null = null,
  right: TreeNode<T> | null = null,
): TreeNode<T> => ({ value, left, right });
