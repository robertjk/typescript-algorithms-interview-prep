import { ListNode } from "../types/list-node";

// 9   Reverse a singly linked list in place; return the new head.
export function reverseList<T>(head: ListNode<T> | null): ListNode<T> | null {
  // O(n) time, O(1) space. The recursive version costs O(n) stack, so mention that.
  let previous: ListNode<T> | null = null;
  let current = head;

  while (current) {
    const next: ListNode<T> | null = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }

  return previous;
}
