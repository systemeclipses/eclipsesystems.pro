"use client";
import {StorefrontPrice} from "./storefront-price";

import { useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { formatStoreMoney, type StorefrontProduct } from "@/lib/storefront-data";
import { productHref, productImageUrl } from "@/lib/storefront-taxonomy";
import { useStorefrontStore } from "@/lib/storefront-store";
import { collectionLooks, type CollectionAudience } from "@/lib/storefront-collection-looks";
import { runwayLooks, runwaySizes } from "@/lib/storefront-runway-data";
import styles from "./storefront-runway.module.css";

type RunwayAudience="mens"|CollectionAudience;
type RunwayLook={name:string;copy:string;model:number;skus:string[]|null;audience:RunwayAudience};
const mensLooks:RunwayLook[]=runwayLooks.map(look=>({...look,skus:null,audience:"mens"}));
const womensLooks:RunwayLook[]=collectionLooks.womens.map((look,model)=>({...look,model,audience:"womens"}));
const kidsLooks:RunwayLook[]=collectionLooks.youth.map((look,model)=>({...look,model,audience:"youth"}));
const combinedLooks=Array.from({length:3},(_,i)=>[mensLooks[i],womensLooks[i],kidsLooks[i]]).flat();

export function StorefrontRunway({ products, audience = "mens" }: { products: StorefrontProduct[]; audience?: RunwayAudience|"all" }) {
  const looks=audience==="all"?combinedLooks:audience==="mens"?mensLooks:audience==="womens"?womensLooks:kidsLooks;
  const title = audience === "womens" ? <>A little ease.<br />A lot of you.</> : audience === "youth" ? <>Made for<br />their kind of day.</> : audience === "all" ? <>Everyday looks.<br />For everyone.</> : <>Find your<br />next rotation.</>;
  const [index, setIndex] = useState(0);
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const bagCount = useStorefrontStore(state => state.cart.reduce((sum, item) => sum + item.qty, 0));
  const addToCart = useStorefrontStore(state => state.addToCart);
  const look = looks[index];
  const kids=look.audience==="youth";
  const women=look.audience==="womens";
  const expectedCategory=women?"Women's":kids?"Youth / Kids":"Men's";
  const picks = (look.skus ? look.skus.map(sku => products.find(p => p.sku === sku)) : [0, 1, 2].map(piece => products.find(p => p.id === `runway-${look.model}-${piece}`))).filter((p): p is StorefrontProduct => !!p && p.category === expectedCategory && p.status === "active" && (!p.trackInventory || p.stockQty > 0));
  function move(next: number) { setIndex((next + looks.length) % looks.length); setMessage(""); }
  function needsSize(product: StorefrontProduct) { return ["Men's", "Women's", "Youth / Kids"].includes(product.category) || /socks/i.test(product.name); }
  function add(items: StorefrontProduct[]) {
    const missing = items.find(p => needsSize(p) && !sizes[p.id]);
    if (missing) {
      setMessage(`Choose a size for ${missing.name}.`);
      document.getElementById(`runway-size-${missing.id}`)?.focus();
      return;
    }
    items.forEach(p => addToCart(p.id, 1, sizes[p.id]));
    setMessage(`${items.length === 1 ? items[0].name : "Your outfit"} added to cart.`);
  }
  if (!picks.length) return null;
  return <section id="shop-the-look" className={`${styles.runway} ${women ? styles.women : kids ? styles.kids : ""} ${audience==="all"?styles.mixed:""}`} aria-label={audience === "all" || audience === "mens" ? "Shop the look" : kids ? "Kids' outfit carousel" : "Women's outfit carousel"} data-runway-audience={audience} data-active-audience={look.audience}>
    <div className={styles.visual}>
      <div className={styles.intro}><span>{audience === "womens" ? "Women's wardrobe" : kids ? "Kids' wardrobe" : "Eclipse wardrobe"}</span><h1>{title}</h1></div>
      <div className={styles.stage} role="group" aria-roledescription="carousel" aria-label="Outfits" tabIndex={0}
        onKeyDown={e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); move(index + (e.key === "ArrowRight" ? 1 : -1)); } }}
        onPointerDown={e => { dragged.current = false; pointer.current = { x: e.clientX, y: e.clientY }; }}
        onPointerUp={e => { const p = pointer.current; pointer.current = null; if (p && Math.abs(e.clientX - p.x) > 40 && Math.abs(e.clientX - p.x) > Math.abs(e.clientY - p.y)) { dragged.current = true; move(index + (e.clientX < p.x ? 1 : -1)); } }}
        onPointerCancel={() => { pointer.current = null; }}>
        <div className={styles.floor} />
        {looks.map((item, i) => {
          const half = Math.floor(looks.length / 2);
          const offset = ((i - index + looks.length + half) % looks.length) - half;
          return <button key={`${item.audience}-${item.model}`} type="button" tabIndex={offset === 0 ? -1 : 0} aria-label={`Show ${item.name}`} aria-hidden={Math.abs(offset) > 2 || undefined} className={`${styles.model} ${offset === 0 ? styles.active : ""} ${item.audience==="youth"?styles.childModel:""}`}
            style={{ "--offset": offset, "--depth": Math.abs(offset), visibility: Math.abs(offset) > 2 ? "hidden" : "visible" } as CSSProperties}
            onClick={() => { if (dragged.current) { dragged.current = false; return; } if (pointer.current) pointer.current = null; if (index !== i) move(i); }}>
            {item.audience === "mens" ? <img src={`/storefront/runway/model-${item.model}.webp`} alt={`${item.name} outfit`} draggable={false} width={640} height={1138} /> : <span className={styles.spriteFrame}><img src={`/storefront/runway/${item.audience}-models.webp`} alt={`${item.audience === "youth" ? "Child" : "Woman"} wearing the ${item.name} outfit`} draggable={false} style={{ "--sprite-index": item.model } as CSSProperties} /></span>}
          </button>;
        })}
      </div>
      <div className={styles.controls}><button type="button" onClick={() => move(index - 1)} aria-label="Previous look"><ArrowLeft size={19} /></button><div className={styles.ticks}>{looks.map((item, i) => <button key={`${item.audience}-${item.model}`} type="button" aria-label={`Show ${item.name}`} aria-current={index === i ? "true" : undefined} onClick={() => move(i)}><span />{index === i && <b>{item.name}</b>}</button>)}</div><button type="button" onClick={() => move(index + 1)} aria-label="Next look"><ArrowRight size={19} /></button></div>
      <p className={styles.reference}>{kids ? "Shop the featured piece in each outfit" : "Shop the pieces worn in each look"}</p>
    </div>
    <div className={styles.panel}>
      <div className={styles.lookHeading}><p>{look.copy}</p></div>
      <div className={styles.pickHeading}>{kids ? "Shop the featured piece" : "Shop this look"} <span>As worn</span></div>
      <div className={styles.products}>{picks.map((p, piece) => <article key={p.id}>
        <Link href={productHref(p)} className={styles.thumbnail}><img src={productImageUrl(p)} alt={p.name} width={96} height={112} className={look.audience === "mens" ? styles.garmentCrop : undefined} style={look.audience === "mens" ? { "--garment-y": `${[32, 73, 96][piece]}%` } as CSSProperties : undefined} /></Link>
        <div className={styles.productInfo}>{p.brand&&<span className={styles.brand}>{p.brand}</span>}<Link href={productHref(p)}>{p.name}</Link><p><StorefrontPrice product={p}/></p>{needsSize(p) && <select id={`runway-size-${p.id}`} aria-label={`Size for ${p.name}`} value={sizes[p.id] ?? ""} onChange={e => setSizes(s => ({ ...s, [p.id]: e.target.value }))}><option value="">Select a size</option>{(runwaySizes(p) ?? (/socks/i.test(p.name) ? ["S/M", "L/XL"] : p.category === "Youth / Kids" ? ["YXS", "YS", "YM", "YL", "YXL"] : ["XS", "S", "M", "L", "XL", "XXL"])).map(s => <option key={s}>{s}</option>)}</select>}</div>
        <button className={styles.add} type="button" aria-label={`Add ${p.name} to cart`} onClick={() => add([p])}><Plus size={18} /></button>
      </article>)}</div>
      {audience==="all"&&<nav className={styles.collectionLinks} aria-label="Shop this collection"><Link href={kids?"/shop/youth":women?"/shop/womens":"/shop/mens"} className={kids?styles.kidsCollection:women?styles.womensCollection:styles.mensCollection}>{kids?"Shop kids’ collection":women?"Shop women’s collection":"Shop men’s collection"}</Link></nav>}
      <div className={styles.bundle}><p role="status" aria-live="polite">{message || "Select a size."}</p><button type="button" onClick={() => add(picks)}><span>{kids ? "Add their favorite" : women ? "Add these pieces" : "Add this look"}</span><strong>{formatStoreMoney(picks.reduce((sum, p) => sum + p.priceCents, 0), picks[0].currency)}</strong></button><Link href="/shop/cart">View bag{bagCount > 0 ? ` (${bagCount})` : ""} </Link></div>
    </div>
  </section>;
}
