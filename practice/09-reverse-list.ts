import { ListNode } from "../types/list-node";

// 9   Reverse a singly linked list in place; return the new head.
//
// Time complexity: O(n)
// Space complexity: O(1)
export function reverseList<T>(head: ListNode<T> | null): ListNode<T> | null {
  let currentNode = head;
  let previousNode: ListNode<T> | null = null;
  while (currentNode) {
    const nextNode = currentNode.next;
    currentNode.next = previousNode;
    previousNode = currentNode;
    currentNode = nextNode;
  }

  return previousNode;
}
