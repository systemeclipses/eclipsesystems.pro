import { describe, expect, it } from "vitest";
import { storefrontDemoOpen } from "../lib/storefront-demo-analytics";

const origin = "https://www.eclipsesystems.pro";
describe("public storefront demonstration measurement", () => {
  it("recognizes an explicit demo link on its marketing package page", () => {
    expect(storefrontDemoOpen("/plans/storefront", origin, "/shop", "storefront")).toBe(true);
    expect(storefrontDemoOpen("/demos", origin, origin + "/shop", "storefront")).toBe(true);
  });
  it.each(["/shop", "/shop/account", "/shop/checkout", "/api/schedule-demo", "/workspace", "/plans/client-portal"])("does not expand tracking into %s", path => {
    expect(storefrontDemoOpen(path, origin, "/shop", "storefront")).toBe(false);
  });
  it.each(["/shop?email=private@example.test", "/shop#account", "/shop/account", "https://other.example/shop", "https://person:secret@www.eclipsesystems.pro/shop", "mailto:someone@example.test"])("rejects a non-public or contextual destination: %s", destination => {
    expect(storefrontDemoOpen("/plans/storefront", origin, destination, "storefront")).toBe(false);
  });
  it("ignores unmarked links and other demonstrations", () => {
    expect(storefrontDemoOpen("/plans/storefront", origin, "/shop")).toBe(false);
    expect(storefrontDemoOpen("/plans/storefront", origin, "/shop", "crm")).toBe(false);
  });
});
