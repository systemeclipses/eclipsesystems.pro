import Link from "next/link";
import type {StorefrontProduct} from "@/lib/storefront-data";
import {productImageUrl} from "@/lib/storefront-taxonomy";
import styles from "./storefront-brands.module.css";

export function StorefrontBrands({products}:{products:StorefrontProduct[]}){
  return <section className={styles.section} aria-labelledby="shop-brands-title">
    <h2 id="shop-brands-title">Shop your favorite brands.</h2>
    <div className={styles.brands}>{['Owala','Stanley','YETI','Alo','Vuori'].map(brand=>{
      const product=products.find(product=>product.brand===brand);
      if(!product)return null;
      return <Link key={brand} href={'/shop/search?q='+encodeURIComponent(brand)} className={styles.card} aria-label={`Shop ${brand}`}>
        <div className={styles.photo}><img src={productImageUrl(product)} alt={product.name} width={400} height={500} loading="lazy"/></div>
        <div className={styles.label}><h3>{brand}</h3><span>Shop</span></div>
      </Link>;
    })}</div>
  </section>;
}
