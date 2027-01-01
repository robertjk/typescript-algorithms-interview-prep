export class ListNode<T> {
  constructor(
    public value: T,
    public next: ListNode<T> | null = null,
  ) {}
}

export const list = <T>(...values: T[]): ListNode<T> | null =>
  values.reduceRight<ListNode<T> | null>(
    (next, value) => new ListNode(value, next),
    null,
  );

export const unlist = <T>(head: ListNode<T> | null): T[] => {
  const out: T[] = [];
  for (let node = head; node && out.length < 100; node = node.next)
    out.push(node.value);
  return out;
};
