import { describe, expect, test } from "bun:test";
import { tree } from "../types/tree-node";
import { levelOrder } from "./10-level-order";

describe("levelOrder", () => {
  test("balanced tree", () => {
    expect(levelOrder(tree(3, tree(9), tree(20, tree(15), tree(7))))).toEqual([
      [3],
      [9, 20],
      [15, 7],
    ]);
  });

  test("missing children", () => {
    expect(
      levelOrder(tree(1, tree(2, tree(4)), tree(3, null, tree(5)))),
    ).toEqual([[1], [2, 3], [4, 5]]);
  });

  test("one-sided tree", () => {
    expect(levelOrder(tree(1, tree(2, tree(3, tree(4)))))).toEqual([
      [1],
      [2],
      [3],
      [4],
    ]);
  });

  test("single node", () => {
    expect(levelOrder(tree(0))).toEqual([[0]]);
  });

  test("empty tree", () => {
    expect(levelOrder(null)).toEqual([]);
  });
});
