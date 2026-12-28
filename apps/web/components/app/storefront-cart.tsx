"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { formatStoreMoney } from "@/lib/storefront-data";
import { productHref, productImageUrl } from "@/lib/storefront-taxonomy";
import { selectCartTotals, useStorefrontStore } from "@/lib/storefront-store";
import { runwayLooks } from "@/lib/storefront-runway-data";
import styles from "./storefront-cart.module.css";

export function StorefrontCartLink() {
  const count = useStorefrontStore(state => state.cart.reduce((sum, item) => sum + item.qty, 0));
  return <Link href="/shop/cart" className={styles.bagLink} aria-label={`View bag, ${count} items`}><ShoppingBag size={18} /><span>{count}</span></Link>;
}

export function StorefrontCart({ onCheckout }: { onCheckout?: () => void }) {
  const store = useStorefrontStore();
  const totals = selectCartTotals(store);
  const currency = store.settings.currency;
  const money = (cents: number) => formatStoreMoney(cents, currency);
  const lines = store.cart.flatMap(item => {
    const product = store.products.find(product => product.id === item.productId);
    return product ? [{ item, product }] : [];
  });
  const count = lines.reduce((sum, { item }) => sum + item.qty, 0);
  const groups = new Map<string, typeof lines>();
  for (const line of lines) {
    const look = runwayLooks.find(look => line.product.id.startsWith(`runway-${look.model}-`));
    const name = look?.name ?? (line.product.category === "Women's" ? "Women's everyday edit" : line.product.category === "Youth / Kids" ? "Their next favorites" : "Everyday essentials");
    groups.set(name, [...(groups.get(name) ?? []), line]);
  }
  return <section className={styles.cart} aria-label="Your shopping bag">
    <div className={styles.heading}><Link href="/shop#shop-the-look"><ArrowLeft size={15} /> Continue shopping</Link><div><h1>Shopping bag</h1>{count > 0 && <span>{count} {count === 1 ? "item" : "items"}</span>}</div></div>
    {lines.length ? <div className={styles.layout}>
      <div className={styles.items}>{Array.from(groups, ([name, group]) => <section key={name} className={styles.group} aria-label={name}>
        <div className={styles.groupHeading}><h2>{name}</h2><span>{group.length} {group.length === 1 ? "style" : "styles"}</span></div>
        {group.map(({ item, product }) => {
          const piece = product.sku.startsWith("RUNWAY-") ? Number(product.sku.split("-")[2]) : null;
          const max = product.trackInventory ? product.stockQty : 99;
          return <article key={`${product.id}-${item.size ?? "one-size"}`} className={styles.item}>
            <Link href={productHref(product)} className={styles.photo}><img src={productImageUrl(product)} alt={product.name} className={piece !== null ? styles.garmentCrop : ""} style={piece !== null ? { "--garment-y": `${[32, 73, 96][piece]}%` } as React.CSSProperties : undefined} /></Link>
            <div className={styles.details}><Link href={productHref(product)}>{product.name}</Link><p>{item.size && `Size ${item.size}`}<span>{money(product.priceCents)} each</span></p><div className={styles.quantity} role="group" aria-label={`Quantity for ${product.name}${item.size ? `, size ${item.size}` : ""}`}><button type="button" disabled={item.qty <= 1} aria-label={`Decrease ${product.name} quantity`} onClick={() => store.updateCartQty(product.id, item.qty - 1, item.size)}><Minus size={13} /></button><output aria-label={`${product.name} quantity`}>{item.qty}</output><button type="button" disabled={item.qty >= max} aria-label={`Increase ${product.name} quantity`} onClick={() => store.updateCartQty(product.id, item.qty + 1, item.size)}><Plus size={13} /></button></div></div>
            <div className={styles.lineEnd}><button type="button" aria-label={`Remove ${product.name}${item.size ? `, size ${item.size}` : ""}`} onClick={() => store.removeFromCart(product.id, item.size)}><X size={16} /></button><strong>{money(product.priceCents * item.qty)}</strong></div>
          </article>;
        })}
      </section>)}</div>
      <aside className={styles.summary} aria-label="Bag summary"><h2>Order summary</h2><dl><div><dt>Subtotal</dt><dd>{money(totals.subtotalCents)}</dd></div><div><dt>Estimated tax</dt><dd>{money(totals.taxCents)}</dd></div><div><dt>Shipping</dt><dd>At checkout</dd></div><div className={styles.total}><dt>Estimated total</dt><dd>{money(totals.totalCents)}</dd></div></dl>{onCheckout ? <button type="button" className={styles.checkout} onClick={onCheckout}>Checkout</button> : <Link href="/shop/checkout" className={styles.checkout}>Checkout</Link>}<p>Demo only. No payment collected.</p><Link href="/shop#shop-the-look" className={styles.continue}>Keep shopping</Link></aside>
    </div> : <div className={styles.empty}><div className={styles.models}>{[1, 5, 4].map(model => <img key={model} src={`/storefront/runway/model-${model}.webp`} alt="" />)}</div><h2>Your bag is empty</h2><p>Add a piece from the collection to get started.</p><Link href="/shop#shop-the-look">Explore the collection <ArrowRight size={17} /></Link></div>}
    <p role="status" aria-live="polite" className={styles.srOnly}>{count} {count === 1 ? "piece" : "pieces"} in your bag. Estimated total {money(totals.totalCents)}.</p>
  </section>;
}
