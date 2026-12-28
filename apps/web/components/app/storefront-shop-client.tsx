"use client";
import {storefrontProductSizes} from "@/lib/storefront-product-sizes";
import sizeStyles from "./storefront-size-picker.module.css";
import {StorefrontPrice} from "./storefront-price";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import genericCatalog from "@/lib/storefront-generic-catalog.json";
import { genericProductImage } from "@/lib/storefront-generic-products";
import { Heart, ShoppingCart, X } from "lucide-react";
import { type StorefrontProduct, type StorefrontSeed } from "@/lib/storefront-data";
import { defaultColorSlug, productHref, productImageUrl, productImages, productType, storefrontColorways } from "@/lib/storefront-taxonomy";
import { useStorefrontStore } from "@/lib/storefront-store";

export type StorefrontHeroSlide = {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  copy: string;
  href: string;
  cta: string;
};

export function StorefrontHydrator({ seed }: { seed: StorefrontSeed }) {
  const hydrateSeed = useStorefrontStore((state) => state.hydrateSeed);

  useEffect(() => {
    void (async () => { await useStorefrontStore.persist.rehydrate(); hydrateSeed(seed); })();
  }, [hydrateSeed, seed]);

  return null;
}

export function AddToCartButton({ product, size, className }: { product: StorefrontProduct; size?: string; className?: string }) {
  const addToCart = useStorefrontStore((state) => state.addToCart);
  const choices=storefrontProductSizes(product);
  const dialog=useRef<HTMLDialogElement>(null);
  const titleId=useId();
  const [selected,setSelected]=useState<string>();
  function add(){
    if(choices.length&&!choices.includes(size??'')){setSelected(undefined);dialog.current?.showModal();return;}
    addToCart(product.id,1,size);
  }
  return <>
    <button type="button" onClick={add} className={className ?? "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#243b31] px-5 text-sm text-white"}><ShoppingCart className="h-4 w-4"/>Add to cart</button>
    {choices.length>0&&<dialog ref={dialog} className={sizeStyles.dialog} aria-labelledby={titleId}>
      <button className={sizeStyles.close} type="button" aria-label="Close size selection" onClick={()=>dialog.current?.close()}><X size={19}/></button>
      <div className={sizeStyles.product}><img src={productImageUrl(product)} alt="" width={90} height={110} loading="lazy"/><div><h2 id={titleId}>{product.name}</h2><StorefrontPrice product={product}/></div></div>
      <form onSubmit={event=>{event.preventDefault();if(!selected||!choices.includes(selected))return;addToCart(product.id,1,selected);dialog.current?.close();}}>
        <fieldset><legend>Select a size</legend><div className={sizeStyles.sizes}>{choices.map(choice=><label key={choice}><input type="radio" name="size" value={choice} checked={selected===choice} onChange={()=>setSelected(choice)} required/><span>{choice}</span></label>)}</div></fieldset>
        <button className={sizeStyles.confirm} type="submit" disabled={!selected}>Add to cart</button>
      </form>
    </dialog>}
  </>;
}

export function SaveButton({ productId, className }: { productId: string; className?: string }) {
  const saved = useStorefrontStore(state => state.savedProductIds.includes(productId));
  const toggleSaved = useStorefrontStore(state => state.toggleSavedProduct);
  return (
    <button
      type="button"
      aria-label={saved ? "Unsave product" : "Save product"}
      aria-pressed={saved}
      onClick={() => toggleSaved(productId)}
      className={className ?? `grid h-10 w-10 place-items-center rounded-full ${saved ? "bg-[#243b31] text-[#aebd84]" : "bg-white text-[#526b46]"}`}
    >
      <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
    </button>
  );
}

export function StorefrontHeroCard({ slides }: { slides: StorefrontHeroSlide[] }) {
  const active = slides[0];
  if (!active) return null;
  const segment = active.href.split("/")[2];
  const prefix = ({ mens: "MENS", womens: "WOMENS", youth: "YOUTH", headwear: "HEADWEAR", drinkware: "DRINKWARE", accessories: "ACCESSORY" } as Record<string, string>)[segment] ?? "MENS";
  const pieces = genericCatalog.filter(item => item.sku.startsWith(prefix)).slice(0, 3);
  return <section className="grid overflow-hidden rounded-[24px] border border-[#d6dfcb] bg-[#e7eddc] text-[#243b31] md:grid-cols-2">
    <div className="flex flex-col justify-center px-7 py-10 md:px-12"><h1 className="text-4xl font-semibold tracking-tight md:text-6xl">{active.title.replace(/Eclipse/gi, "Everyday")}</h1><p className="mt-4 max-w-sm text-sm leading-relaxed text-[#596b56]">Easy staples, considered details, and pieces worth wearing again.</p><a href="#featured" className="mt-6 w-fit rounded-md bg-[#243b31] px-6 py-3 text-sm text-[#f7f9f6]">Explore the collection</a></div>
    <div className="grid grid-cols-3 items-center gap-3 p-6">{pieces.map(item => <img key={item.sku} src={genericProductImage(item.sku)!} alt={item.name} className="aspect-[.7] w-full rounded-lg bg-white object-contain" />)}</div>
  </section>;
}

export function ProductGallery({ product }: { product: StorefrontProduct }) {
  const images = useMemo(() => productImages(product), [product]);
  const [selected, setSelected] = useState(defaultColorSlug(product) ?? images[0]?.slug ?? storefrontColorways[0].slug);
  const active = images.find((item) => item.slug === selected) ?? images[0];

  if (!active) return null;

  return (
    <div className="grid gap-4">
      <div className="relative grid aspect-square place-items-center overflow-hidden rounded-md bg-white">
        <SaveButton productId={product.id} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white text-[#526b46] shadow-sm" />
        <img src={active.url} alt={active.slug === "shown" || active.slug === "as-worn" ? product.name : `${product.name} in ${active.name}`} className="h-full w-full object-contain" />
      </div>
      <div className="flex flex-wrap gap-2">
        {images.filter(image => image.slug !== "shown" && image.slug !== "as-worn").map((image) => (
          <button
            key={image.slug}
            type="button"
            onClick={() => setSelected(image.slug)}
            aria-label={`${image.name} colorway`}
            className={`grid h-11 w-11 place-items-center rounded-md border bg-white ${selected === image.slug ? "border-[#526b46]" : "border-[#d6dfcb]"}`}
          >
            <span className="h-5 w-5 rounded-full border border-black/10" style={{ backgroundColor: image.hex }} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProductOptions({ product, sizes }: { product: StorefrontProduct; sizes: string[] }) {
  const [size, setSize] = useState<string>();
  return (
    <div className="grid gap-5">
      {sizes.length ? (
        <div>
          <p className="text-xs font-black uppercase tracking-[0.12em] text-[#6d6a4a]">Size</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSize(item)}
                aria-pressed={size===item}
                className={`h-10 min-w-12 rounded-md border px-3 text-sm font-bold ${size === item ? "border-[#243b31] bg-[#243b31] text-[#f7f9f6]" : "border-[#d6dfcb] bg-white text-[#243b31]"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <AddToCartButton product={product} size={size} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#243b31] px-5 text-sm font-black uppercase text-[#f7f9f6] transition hover:bg-[#243b31]" />
    </div>
  );
}



function broadGroup(product: StorefrontProduct, segment: string) {
  const type = productType(product);
  if (["new-arrivals", "best-sellers", "sale"].includes(segment)) {
    if (["Tees", "Pocket Tees", "Long Sleeves", "Tanks"].includes(type)) return "Apparel";
    if (["Hoodies", "Crews", "Jackets"].includes(type)) return "Layers";
    if (["Joggers", "Leggings"].includes(type)) return "Bottoms";
    if (["Caps", "Beanies"].includes(type)) return "Headwear";
    return "Accessories";
  }
  if (["mens", "womens", "youth"].includes(segment)) {
    if (["Tees", "Pocket Tees", "Long Sleeves", "Tanks"].includes(type)) return "Tops";
    if (["Hoodies", "Crews", "Jackets"].includes(type)) return "Layers";
    if (["Joggers", "Leggings"].includes(type)) return "Bottoms";
    return type;
  }
  if (segment === "accessories") {
    if (["Totes", "Pouches", "Lanyards"].includes(type)) return "Carry";
    if (["Socks", "Pins"].includes(type)) return "Small Goods";
    return type;
  }
  return type;
}

function matchesPrice(product: StorefrontProduct, price: string) {
  if (price === "under-25") return product.priceCents < 2500;
  if (price === "25-50") return product.priceCents >= 2500 && product.priceCents <= 5000;
  if (price === "50-plus") return product.priceCents > 5000;
  return true;
}

export function FilteredProductGrid({ products, segment }: { products: StorefrontProduct[]; segment: string }) {
  const [audience, setAudience] = useState("all");
  const [price, setPrice] = useState("all");
  const [type, setType] = useState("all");
  const types = useMemo(() => Array.from(new Set(products.map(productType))), [products]);
  const audiences = useMemo(() => Array.from(new Set(products.map((product) => product.category))), [products]);
  const filtered = useMemo(() => products.filter((product) => {
    if (audience !== "all" && product.category !== audience) return false;
    if (type !== "all" && productType(product) !== type) return false;
    if (!matchesPrice(product, price)) return false;
    return true;
  }), [audience, price, products, type]);
  const groups = useMemo(() => {
    const next = new Map<string, StorefrontProduct[]>();
    for (const product of filtered) {
      const group = broadGroup(product, segment);
      next.set(group, [...(next.get(group) ?? []), product]);
    }
    return Array.from(next.entries()).map(([name, items]) => ({ name, products: items }));
  }, [filtered, segment]);
  const hasFilters = audience !== "all" || price !== "all" || type !== "all";

  return (
    <div id="featured" className="mt-8 scroll-mt-36">
      <div className="sticky top-[105px] z-30 -mx-6 overflow-x-auto border-y border-[#d6dfcb] bg-[#f7f9f6]/95 px-6 py-3 backdrop-blur">
        <div className="flex min-w-max items-center gap-3">
          {audiences.length > 1 ? (
            <select value={audience} onChange={(event) => setAudience(event.target.value)} className="h-10 rounded-full border border-[#d6dfcb] bg-white px-4 text-xs font-black uppercase">
              <option value="all">All genders</option>
              {audiences.map((item) => <option key={item} value={item}>{item.replace(" / Kids", "")}</option>)}
            </select>
          ) : null}
          <select value={type} onChange={(event) => setType(event.target.value)} className="h-10 rounded-full border border-[#d6dfcb] bg-white px-4 text-xs font-black uppercase">
            <option value="all">All types</option>
            {types.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={price} onChange={(event) => setPrice(event.target.value)} className="h-10 rounded-full border border-[#d6dfcb] bg-white px-4 text-xs font-black uppercase">
            <option value="all">All prices</option>
            <option value="under-25">Under $25</option>
            <option value="25-50">$25-$50</option>
            <option value="50-plus">$50+</option>
          </select>
          {hasFilters ? (
            <button type="button" onClick={() => { setAudience("all"); setPrice("all"); setType("all"); }} className="h-10 rounded-full border border-[#d6dfcb] bg-[#243b31] px-4 text-xs font-black uppercase text-[#f7f9f6]">
              Clear
            </button>
          ) : null}
          <span className="pl-2 text-xs font-black uppercase text-[#657461]">{filtered.length} items</span>
        </div>
      </div>
      <div className="mt-8 grid gap-12">
        {groups.map((group) => (
          <section key={group.name} id={group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-40">
            <div className="flex items-end justify-between gap-4 border-b border-[#d6dfcb] pb-3">
              <h2 className="font-title text-3xl font-black">{group.name}</h2>
              <p className="text-xs font-black uppercase text-[#657461]">{group.products.length} items</p>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5">
              {group.products.map((product) => <FilterProductCard key={product.id} product={product} />)}
            </div>
          </section>
        ))}
        {!groups.length ? <div className="rounded-xl border border-[#d6dfcb] bg-[#ffffff] p-8 text-center"><h2 className="text-2xl font-medium">No pieces to show</h2><p className="mt-3 text-sm text-[#657461]">Try clearing the filters, or explore another collection.</p><a href="/shop" className="mt-5 inline-block text-sm text-[#526b46]">Back to the collection</a></div> : null}
      </div>
    </div>
  );
}

function FilterProductCard({ product, colorSlug }: { product: StorefrontProduct; colorSlug?: string }) {
  const image = productImageUrl(product, colorSlug ?? defaultColorSlug(product));
  return (
    <article style={{ backgroundColor: "#ffffff" }} className="shop-product-card group overflow-hidden rounded-[18px] border border-[#d6dfcb] bg-white p-3 text-[#243b31] shadow-sm transition hover:-translate-y-0.5 hover:border-[#aebd84] hover:shadow-xl hover:shadow-[#243b31]/10">
      <div style={{ backgroundColor: "#ffffff" }} className="relative overflow-hidden rounded-[16px] bg-white">
        <SaveButton productId={product.id} className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full text-[#526b46] transition hover:bg-white" />
        <a href={productHref(product)} style={{ backgroundColor: "#ffffff" }} className="grid aspect-[1.24] w-full place-items-center overflow-hidden rounded-[16px] bg-white px-5 py-5">
          {image ? <img src={image} alt={product.name} className="h-full w-full object-contain transition duration-300 group-hover:scale-105" /> : null}
        </a>
      </div>
      <div className="pt-3">
        <div className="mb-4 flex items-center gap-2">
          {productImages(product).filter(image => image.slug !== "shown" && image.slug !== "as-worn").slice(0, 4).map((colorway) => (
            <span key={colorway.slug} className={`grid h-9 w-8 place-items-center rounded-md border bg-[#ffffff] shadow-sm ${(colorSlug ?? defaultColorSlug(product)) === colorway.slug ? "border-[#526b46]" : "border-[#d6dfcb]"}`}>
              <span className="h-3 w-4 rounded-full" style={{ backgroundColor: colorway.hex }} />
            </span>
          ))}
        </div>
        <a href={productHref(product)} className="block">
          {product.brand&&<span className="shop-product-brand">{product.brand}</span>}<p className="text-base font-semibold leading-5 text-[#243b31]">{product.name}</p>
          <p className="mt-1 text-[10px] font-black uppercase tracking-[0.08em] text-[#526b46]">{product.category}</p>
        </a>
        <p className="mt-6 text-sm font-semibold text-[#243b31]">
          <StorefrontPrice product={product}/>
        </p>
      </div>
      <div className="pt-5">
        <AddToCartButton product={product} className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-md bg-[#243b31] px-3 text-sm font-black uppercase text-[#f7f9f6] transition hover:bg-[#243b31]" />
      </div>
    </article>
  );
}
