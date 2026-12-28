import type { StorefrontProduct } from "@/lib/storefront-data";
import { productImageUrl } from "@/lib/storefront-taxonomy";
import { runwayProductView } from "@/lib/storefront-runway-crops";

/** A responsive view of the actual garment, shared by the outfit and bag. */
export function StorefrontProductPhoto({ product }: { product: StorefrontProduct }) {
  const src = productImageUrl(product);
  const viewBox = runwayProductView(product.sku, src ?? "");
  if (!viewBox) return <img src={src} alt={product.name} width={96} height={112} />;
  return (
    <svg viewBox={viewBox} width={96} height={112} role="img" aria-label={product.name} preserveAspectRatio="xMidYMid meet">
      <image href={src} width={640} height={1138} />
    </svg>
  );
}
