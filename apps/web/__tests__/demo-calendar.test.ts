import { describe, it, expect } from "vitest";
import { demoDateOffset, demoDayDistance } from "../lib/demo-calendar";

describe("sample date-only calendar", () => {
  it("keeps due-today and overdue distinctions on a shared reference day", () => {
    expect(demoDayDistance("2026-12-08", "2026-12-09")).toBe(-1);
    expect(demoDayDistance("2026-12-09", "2026-12-09")).toBe(0);
    expect(demoDayDistance("2026-12-10", "2026-12-09")).toBe(1);
  });
  it("uses calendar days across daylight-saving and year transitions", () => {
    expect(demoDateOffset("2026-03-07", 2)).toBe("2026-03-09");
    expect(demoDayDistance("2026-03-09", "2026-03-07")).toBe(2);
    expect(demoDateOffset("2026-11-01", -1)).toBe("2026-10-31");
    expect(demoDateOffset("2026-12-31", 1)).toBe("2027-01-01");
    expect(demoDateOffset("2028-02-28", 2)).toBe("2028-03-01");
  });
  it("keeps a cached scenario coherent when viewed on another calendar day", () => {
    for (const reference of ["2026-03-07", "2026-03-09", "2026-12-08", "2026-12-09"]) {
      expect(demoDayDistance(demoDateOffset(reference, -3), reference)).toBe(-3);
      expect(demoDayDistance(demoDateOffset(reference, 7), reference)).toBe(7);
    }
  });
  it("does not turn invalid or missing days into a due-today value", () => {
    for (const value of ["", "2026-02-29", "2026-02-30", "2026-13-01", "2026-1-01"]) {
      expect(demoDayDistance(value, "2026-12-09")).toBeNull();
      expect(() => demoDateOffset(value, 1)).toThrow(RangeError);
    }
    expect(() => demoDateOffset("2026-12-09", 1.5)).toThrow(RangeError);
  });
});
