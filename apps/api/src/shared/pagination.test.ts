import { describe, expect, it } from "vitest";
import { paginationSkipTake, toPaginated } from "./pagination";

describe("paginationSkipTake", () => {
  it("computes skip/take for the first page", () => {
    expect(paginationSkipTake(1, 20)).toEqual({ skip: 0, take: 20 });
  });

  it("computes skip/take for a later page", () => {
    expect(paginationSkipTake(3, 10)).toEqual({ skip: 20, take: 10 });
  });
});

describe("toPaginated", () => {
  it("computes totalPages, rounding up", () => {
    const result = toPaginated(["a", "b"], 25, 1, 10);
    expect(result).toEqual({ items: ["a", "b"], page: 1, pageSize: 10, total: 25, totalPages: 3 });
  });

  it("never reports fewer than 1 total page, even with zero results", () => {
    const result = toPaginated([], 0, 1, 10);
    expect(result.totalPages).toBe(1);
  });
});
