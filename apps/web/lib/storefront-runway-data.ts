import type { StorefrontProduct } from "./storefront-data";

// Demo garments are mapped explicitly to the supplied model photographs.
// Names describe visible garments; they do not assert a designer or supplier.
export const runwayLooks = [
  { name: "The city edit", model: 1, copy: "Charcoal knit, deep blue denim, and grey sneakers.", pieces: [["Charcoal rib-knit sweater", 6800], ["Deep blue relaxed jeans", 7200], ["Grey low-top sneakers", 8500]] },
  { name: "After hours", model: 5, copy: "An oversized white tee with washed denim and black sneakers.", pieces: [["White oversized tee", 2800], ["Washed grey-blue baggy jeans", 7200], ["Black and cream sneakers", 8500]] },
  { name: "Off the clock", model: 4, copy: "Olive rib knit, brown trousers, and a grounded suede shoe.", pieces: [["Olive rib-knit sweater", 6800], ["Brown wide-leg trousers", 7400], ["Tan lace-up shoes", 8900]] },
  { name: "Studio day", model: 6, copy: "A black oversized tee, light-wash denim, and white sneakers.", pieces: [["Black oversized tee", 2800], ["Light-wash baggy jeans", 7200], ["White low-top sneakers", 8500]] },
  { name: "Weekend uniform", model: 3, copy: "Rust rib knit, faded charcoal jeans, and black shoes.", pieces: [["Rust rib-knit sweater", 6800], ["Faded charcoal relaxed jeans", 7200], ["Black leather shoes", 8900]] },
  { name: "Out of office", model: 2, copy: "A grey crewneck, pale blue denim, and white-grey sneakers.", pieces: [["Grey relaxed crewneck", 5800], ["Pale blue wide-leg jeans", 7200], ["White and grey sneakers", 8500]] }
] as const;

export const runwayProducts: StorefrontProduct[] = runwayLooks.flatMap(look => look.pieces.map(([name, priceCents], piece) => ({
  id: `runway-${look.model}-${piece}`, orgId: "org-storefront-demo", name,
  description: `${name}, as worn in ${look.name}. Demonstration catalog item; the photograph shows the complete outfit.`,
  category: "Men's", priceCents, currency: "USD", sku: `RUNWAY-${look.model}-${piece}`,
  trackInventory: true, stockQty: 24, lowStockThreshold: 3, status: "active", isService: false,
  imageUrl: `/storefront/runway/model-${look.model}.webp`
})));

export function runwaySizes(product: StorefrontProduct) {
  if (!product.sku.startsWith("RUNWAY-")) return null;
  return product.sku.endsWith("-2") ? ["EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45", "EU 46"] : ["XS", "S", "M", "L", "XL", "XXL"];
}
