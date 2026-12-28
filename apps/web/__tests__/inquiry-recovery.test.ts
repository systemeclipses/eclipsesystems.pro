import { describe, expect, it } from "vitest";
import { canRecoverInquiry, inquiryCopy } from "../lib/inquiry-recovery";

describe("unconfirmed inquiry recovery", () => {
  it("retains only a known, buyer-selected source in the recovery copy", () => {
    const fields = {name:"Example", email:"buyer@example.test", business:"Example", employees:"", needs:"Review a handoff"};
    expect(inquiryCopy({...fields,discoverySource:"introduction"})).toContain("How I found Eclipse: Personal introduction");
    expect(inquiryCopy({...fields,discoverySource:"someone@example.test"})).not.toContain("someone@example.test");
    expect(inquiryCopy(fields)).not.toContain("How I found Eclipse");
  });
  it.each([null, 200, 502, 503, 504])("keeps a local copy available after unconfirmed delivery (%s)", status => {
    expect(canRecoverInquiry(status, "buyer@example.test", "Example Company")).toBe(true);
  });
  it.each([400, 401, 403, 409, 422, 429])("does not offer another route for a rejected request (%s)", status => {
    expect(canRecoverInquiry(status, "buyer@example.test", "Example Company")).toBe(false);
  });
  it.each([
    ["employee@galactic-inc.com", "Example"],
    ["employee@office.galactic-inc.com", "Example"],
    ["personal@example.test", "Galactic, Inc."],
  ])("does not offer recovery around permanent exclusions, even on network failure", (email, company) => {
    expect(canRecoverInquiry(null, email, company)).toBe(false);
    expect(canRecoverInquiry(503, email, company)).toBe(false);
  });
  it("retains the buyer's inquiry as plain text without inventing headcount", () => {
    const result = inquiryCopy({ name: "Example Buyer", email: "buyer@example.test", business: "Example Company", employees: "", needs: "A catalog with sizes\nThen an order review.", demo: "Storefront" });
    expect(result).toContain("Demo interest: Storefront");
    expect(result).toContain("A catalog with sizes\nThen an order review.");
    expect(result).not.toContain("Employee count");
    expect(result).not.toContain("mailto:");
  });
});
