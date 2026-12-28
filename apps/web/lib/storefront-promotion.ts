import type {StorefrontProduct} from "./storefront-data";

export const storefrontSalePercent=25;
const selectedStyles=new Set([
  'MENS-HEAVYWEIGHT-LOGO-TEE','MENS-VINTAGE-WASH-HOODIE','MENS-FLEECE-JOGGER',
  'WOMENS-CROP-LOGO-TEE','WOMENS-RIBBED-TANK','WOMENS-STUDIO-JOGGER',
  'YOUTH-LOGO-TEE','YOUTH-MINI-HOODIE'
]);
export function isStorefrontSaleItem(product:StorefrontProduct){
  return !product.isService&&selectedStyles.has(product.sku.toUpperCase());
}
/** Demo merchandising only. Keep the actual base price and avoid stacking on hydration. */
export function withStorefrontPromotion(product:StorefrontProduct):StorefrontProduct{
  if(!isStorefrontSaleItem(product))return product;
  const original=product.compareAtPriceCents??product.priceCents;
  return {...product,compareAtPriceCents:original,priceCents:Math.round(original*(100-storefrontSalePercent)/100)};
}
