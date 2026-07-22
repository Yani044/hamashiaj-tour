import { searchQuerySchema } from "@hamashiaj/shared-types";
import { describe, expect, it } from "vitest";

describe("searchQuerySchema", () => {
  it("applies defaults when only required-free fields are given", () => {
    const result = searchQuerySchema.parse({});
    expect(result).toMatchObject({ sort: "relevance", page: 1, pageSize: 12 });
  });

  it("coerces numeric query-string values", () => {
    const result = searchQuerySchema.parse({ page: "2", pageSize: "24", passengers: "3", minPrice: "100" });
    expect(result.page).toBe(2);
    expect(result.pageSize).toBe(24);
    expect(result.passengers).toBe(3);
    expect(result.minPrice).toBe(100);
  });

  it("rejects a pageSize above the max of 50", () => {
    expect(() => searchQuerySchema.parse({ pageSize: "500" })).toThrow();
  });

  it("rejects an invalid sort value", () => {
    expect(() => searchQuerySchema.parse({ sort: "random" })).toThrow();
  });

  it("accepts a well-formed date filter", () => {
    const result = searchQuerySchema.parse({ checkIn: "2026-08-01", checkOut: "2026-08-10" });
    expect(result.checkIn).toBe("2026-08-01");
    expect(result.checkOut).toBe("2026-08-10");
  });
});
