"use client";

import {useEffect,useRef} from "react";
import {usePathname} from "next/navigation";
import Link from "next/link";
import {Menu,X} from "lucide-react";
import styles from "./storefront-menu.module.css";

export function StorefrontMenu(){
  const panel=useRef<HTMLDivElement>(null);
  const close=useRef<HTMLButtonElement>(null);
  const pathname=usePathname();
  useEffect(()=>{panel.current?.hidePopover();},[pathname]);
  function dismiss(){panel.current?.hidePopover();}
  return <>
    <button type="button" className={styles.trigger} popoverTarget="storefront-menu" aria-label="Open shop menu"><Menu size={20}/></button>
    <div id="storefront-menu" ref={panel} popover="auto" role="dialog" aria-labelledby="shop-menu-title" className={styles.panel} onToggle={()=>{if(panel.current?.matches(':popover-open'))close.current?.focus();}}>
      <header className={styles.header}><Link href="/shop" onClick={dismiss} aria-label="Eclipse shop home"><img src="/brand/wordmark-white.png" alt="Eclipse" width={110} height={46}/></Link><button ref={close} type="button" popoverTarget="storefront-menu" popoverTargetAction="hide" aria-label="Close shop menu"><X size={21}/></button></header>
      <div className={styles.body}>
        <h2 id="shop-menu-title">Shop</h2>

        <nav aria-label="Featured collections" className={styles.featured}><Link href="/shop/new-arrivals" onClick={dismiss}>New arrivals</Link><Link href="/shop/best-sellers" onClick={dismiss}>Best sellers</Link><Link href="/shop/sale" onClick={dismiss}>Sale</Link></nav>
        <nav aria-label="Shop clothing" className={styles.clothing}>{[{name:'Men',href:'mens',tone:'sage'},{name:'Women',href:'womens',tone:'lilac'},{name:'Kids',href:'youth',tone:'blue'}].map(item=><Link href={'/shop/'+item.href} onClick={dismiss} key={item.href}><strong>{item.name}</strong><span className={`${styles.swatch} ${styles[item.tone]}`} aria-hidden="true"/></Link>)}</nav>
        <nav aria-label="Accessories and more" className={styles.extras}><h3>Accessories &amp; more</h3><div>{[{name:'All accessories',slug:'accessories'},{name:'Headwear',slug:'headwear'},{name:'Drinkware',slug:'drinkware'},{name:'Stickers & decals',slug:'stickers'},{name:'Prints',slug:'prints'}].map(item=><Link key={item.slug} href={'/shop/'+item.slug} onClick={dismiss}>{item.name}</Link>)}</div></nav>
        <nav aria-label="Shopping help" className={styles.help}><Link href="/shop/saved" onClick={dismiss}>Saved items</Link><Link href="/shop/help#shipping" onClick={dismiss}>Shipping</Link><Link href="/shop/help#returns" onClick={dismiss}>Returns</Link></nav>
      </div>
    </div>
  </>;
}
