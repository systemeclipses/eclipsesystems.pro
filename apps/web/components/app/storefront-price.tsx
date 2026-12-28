import {formatStoreMoney,type StorefrontProduct} from "@/lib/storefront-data";
export function StorefrontPrice({product}:{product:StorefrontProduct}){
  const onSale=!!product.compareAtPriceCents&&product.compareAtPriceCents>product.priceCents;
  return <span className={`shop-price${onSale?' shop-price-discounted':''}`}><span>{formatStoreMoney(product.priceCents,product.currency)}</span>{onSale&&<><s aria-label={`Original price ${formatStoreMoney(product.compareAtPriceCents!,product.currency)}`}>{formatStoreMoney(product.compareAtPriceCents!,product.currency)}</s><span className="shop-sale-tag">25% off</span></>}</span>;
}
