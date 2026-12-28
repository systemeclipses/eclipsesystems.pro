import {withStorefrontPromotion} from "./storefront-promotion";
import catalog from "./storefront-generic-catalog.json";
import type { StorefrontProduct } from "./storefront-data";

export function genericProductImage(sku: string) {
  const item = catalog.find(item => item.sku === sku.toUpperCase());
  if (!item) return null;
  return "image" in item && typeof item.image === "string" ? item.image : `/products/generic/${sku.toLowerCase()}.jpg`;
}

export function withGenericProduct(product: StorefrontProduct): StorefrontProduct {
  const item = catalog.find(item => item.sku === product.sku.toUpperCase());
  if (!item) return product;
  return withStorefrontPromotion({ ...product, name: item.name, brand: undefined, description: item.description, imageUrl: genericProductImage(product.sku)! });
}
