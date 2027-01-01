import { describe, expect, test } from "bun:test";
import { list, unlist } from "../types/list-node";
import { reverseList } from "./09-reverse-list";

describe("reverseList", () => {
  test("reverses a list", () => {
    expect(unlist(reverseList(list(1, 2, 3)))).toEqual([3, 2, 1]);
  });

  test("single node", () => {
    expect(unlist(reverseList(list(1)))).toEqual([1]);
  });

  test("empty list", () => {
    expect(reverseList(null)).toBeNull();
  });
});
