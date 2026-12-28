import type {StorefrontProduct} from "./storefront-data";
import {runwaySizes} from "./storefront-runway-data";
export function storefrontProductSizes(product:StorefrontProduct):string[]{
  const runway=runwaySizes(product);
  if(runway)return runway;
  if(product.category==='Youth / Kids')return ['YXS','YS','YM','YL','YXL'];
  if(product.category==="Men's"||product.category==="Women's")return ['XS','S','M','L','XL','XXL'];
  if(/socks/i.test(product.name))return ['S/M','L/XL'];
  return [];
}
