"use client";

import type { StorefrontProduct } from "@/lib/storefront-data";
import type { CollectionAudience } from "@/lib/storefront-collection-looks";
import { StorefrontRunway } from "./storefront-runway";

export function StorefrontCollectionCarousel({ audience, products }: { audience: CollectionAudience; products: StorefrontProduct[] }) {
  return <StorefrontRunway key={audience} audience={audience} products={products} />;
}
