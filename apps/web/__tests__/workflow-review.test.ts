import { describe, expect, it } from "vitest";
import { buildWorkflowBrief, emptyReview, reviewError, workflowChoices } from "../lib/workflow-review";
const complete = { workflow: "jobs", method: "mixed", gap: "missing", repeats: "", minutes: "" };
describe("local workflow planning brief", () => {
  it("requires a real workflow before advancing and rejects inherited properties", () => {
    expect(reviewError(emptyReview, 0)?.field).toBe("workflow");
    expect(reviewError({ ...complete, workflow: "toString" }, 0)?.field).toBe("workflow");
    expect(reviewError({ ...complete, method: "constructor" }, 1)?.field).toBe("method");
    expect(reviewError({ ...complete, gap: "__proto__" }, 1)?.field).toBe("gap");
  });
  it("does not demand a time estimate or invent a savings figure", () => {
    const brief = buildWorkflowBrief(complete); expect(brief.ok).toBe(true);
    if (brief.ok) { expect(brief.estimate).toBeNull(); expect(brief.text).not.toContain("hours each week"); expect(brief.limit).toContain("pricing"); }
  });
  it.each([["0", "0", "0 minutes"], ["10", "6", "1 hour"], ["1", "1", "1 minute"], ["1", "0.5", "0.5 minutes"], ["10000", "480", "80,000 hours"]])("bounds and labels the planning estimate %s × %s", (repeats, minutes, expected) => {
    const brief = buildWorkflowBrief({ ...complete, repeats, minutes }); expect(brief.ok).toBe(true);
    if (brief.ok) { expect(brief.estimate).toContain(expected); expect(brief.estimate).toContain("not verified or guaranteed savings"); }
  });
  it.each([["", "5"], ["10", ""], ["-1", "5"], ["1.5", "5"], ["10001", "5"], ["1", "481"], ["1", "0.3"], ["1", "Infinity"], ["1", "1e2"], [" ", "5"]])("rejects incomplete or invalid estimates %s × %s", (repeats, minutes) => {
    expect(buildWorkflowBrief({ ...complete, repeats, minutes }).ok).toBe(false);
  });
  it("routes each selected workflow to its relevant conversation without answers in its URL", () => {
    for (const workflow of Object.keys(workflowChoices)) {
      const brief = buildWorkflowBrief({ ...complete, workflow, repeats: "67", minutes: "8" }); expect(brief.ok).toBe(true);
      if (!brief.ok) continue;
      const url = new URL(brief.href, "https://www.eclipsesystems.pro");
      if (workflow === "hours") {
        expect(url.searchParams.get("utm_source")).toBe("eclipsesystems");
        expect(url.searchParams.get("utm_content")).toBe("workflow_review");
      } else {
        expect([...url.searchParams.keys()].some(key => key.startsWith("utm_"))).toBe(false);
      }
      expect(url.pathname).toBe("/contact"); expect(url.hostname).toBe(workflow === "hours" ? "clockeclipse.com" : "www.eclipsesystems.pro");
      for (const key of ["workflow", "method", "gap", "repeats", "minutes", "brief"]) expect(url.searchParams.has(key)).toBe(false);
      expect(url.searchParams.get("demo")).toBe(workflow === "orders" ? "storefront" : null);
    }
  });
});
