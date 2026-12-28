import { describe, expect, it } from "vitest";
import { runwayProducts } from "../lib/storefront-runway-data";
import { runwayProductView } from "../lib/storefront-runway-crops";

describe("outfit garment views", () => {
  it("keeps every existing outfit garment within its source image", () => {
    expect(runwayProducts).toHaveLength(18);
    for (const product of runwayProducts) {
      const view = runwayProductView(product.sku, product.imageUrl!);
      expect(view).not.toBeNull();
      const [x, y, width, height] = view!.split(" ").map(Number);
      expect(x).toBeGreaterThanOrEqual(0); expect(y).toBeGreaterThanOrEqual(0);
      expect(width).toBeGreaterThan(0); expect(height).toBeGreaterThan(0);
      expect(x + width).toBeLessThanOrEqual(640); expect(y + height).toBeLessThanOrEqual(1138);
      // Shoes occupy the bottom of these model photos, not the trouser area.
      if (product.sku.endsWith("-2")) expect(y).toBeGreaterThanOrEqual(1035);
    }
  });
  it("does not reuse a crop when a product has a different photo", () => {
    expect(runwayProductView("RUNWAY-1-2", "/storefront/runway/model-2.webp")).toBeNull();
    expect(runwayProductView("RUNWAY-1-2", "/products/sneakers.jpg")).toBeNull();
  });
  it.each(["RUNWAY-7-2", "RUNWAY-1-3", "RUNWAY-1-2-extra", "WOMENS-TEE", "RUNWAY-1-02"])("leaves unrelated or invalid SKU %s alone", sku => {
    expect(runwayProductView(sku, "/storefront/runway/model-1.webp")).toBeNull();
  });
});
