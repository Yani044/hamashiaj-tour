import { describe, expect, it } from "vitest";
import { assertExactlyOneProductFk, isProductFkField, productFkRecord } from "./productFk";

describe("assertExactlyOneProductFk", () => {
  it("returns the field and id when exactly one FK is present", () => {
    expect(assertExactlyOneProductFk({ excursionId: "exc_1" })).toEqual({ field: "excursionId", id: "exc_1" });
  });

  it("throws when no FK is present", () => {
    expect(() => assertExactlyOneProductFk({})).toThrow();
  });

  it("throws when more than one FK is present", () => {
    expect(() => assertExactlyOneProductFk({ accommodationId: "a1", packageId: "p1" })).toThrow();
  });

  it("ignores null/undefined FKs when picking the single present one", () => {
    expect(
      assertExactlyOneProductFk({
        accommodationId: null,
        excursionId: undefined,
        groupTripId: "gt_1",
        packageId: null,
      }),
    ).toEqual({ field: "groupTripId", id: "gt_1" });
  });
});

describe("productFkRecord", () => {
  it("sets only the requested field, leaving the rest undefined", () => {
    expect(productFkRecord("packageId", "pkg_1")).toEqual({
      accommodationId: undefined,
      excursionId: undefined,
      groupTripId: undefined,
      packageId: "pkg_1",
    });
  });
});

describe("isProductFkField", () => {
  it("accepts the four known FK field names", () => {
    expect(isProductFkField("accommodationId")).toBe(true);
    expect(isProductFkField("excursionId")).toBe(true);
    expect(isProductFkField("groupTripId")).toBe(true);
    expect(isProductFkField("packageId")).toBe(true);
  });

  it("rejects anything else", () => {
    expect(isProductFkField("destinationId")).toBe(false);
    expect(isProductFkField("")).toBe(false);
  });
});
