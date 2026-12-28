import {StorefrontBrands} from "./storefront-brands";
import {StorefrontFooter} from "./storefront-footer";
import {StorefrontPrice} from "./storefront-price";
import { StorefrontCollectionCarousel } from "@/components/app/storefront-collection-carousel";
import {StorefrontMenu} from "./storefront-menu";
import { StorefrontCartLink } from "@/components/app/storefront-cart";
import {storefrontProductSizes} from "@/lib/storefront-product-sizes";
import { StorefrontRunway } from "@/components/app/storefront-runway";
import Link from "next/link";
import "./storefront-modern.css";
import { ArrowRight, ChevronRight, Heart, Search, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import type { StorefrontProduct, StorefrontSeed } from "@/lib/storefront-data";
import {
  defaultColorSlug,
  groupByProductType,
  productHref,
  productImageUrl,
  productSlug,
  productType,
  segmentLabel,
  productImages
} from "@/lib/storefront-taxonomy";
import { AddToCartButton, FilteredProductGrid, ProductGallery, ProductOptions, SaveButton, StorefrontHydrator } from "@/components/app/storefront-shop-client";

function shoppable(product: StorefrontProduct) {
  return product.status === "active" && (product.isService || !product.trackInventory || product.stockQty > 0);
}


export function activeProducts(seed: StorefrontSeed) {
  return seed.products.filter(shoppable);
}

export function findProductBySlug(products: StorefrontProduct[], slug: string) {
  return products.find((product) => productSlug(product) === slug) ?? null;
}


export function StorefrontNav() {
  return <header className="shop-navigation sticky top-0 z-50 border-b border-[#d6dfcb] bg-white text-[#243b31]">
    <div className="bg-[#243b31] text-white"><Link href="/shop/sale" className="shop-promotion"><strong>25% off selected styles</strong><span>Shop the sale</span></Link></div>
    <div className="shop-nav-bar">
      <Link href="/shop" className="shop-brand" aria-label="Eclipse shop home"><img src="/brand/wordmark-white.png" alt="Eclipse" width={142} height={60}/></Link>
      <form action="/shop/search" role="search" className="shop-central-search"><Search size={18} aria-hidden="true"/><input name="q" aria-label="Search products" maxLength={100} placeholder="Find your next favorite"/><button type="submit" aria-label="Search products">Search</button></form>
      <div className="shop-nav-utilities">

        <Link href="/shop/saved" aria-label="Saved items" className="shop-nav-icon shop-saved-icon"><Heart size={18}/></Link>
        <Link href="/shop/account" aria-label="Your account" className="shop-nav-icon"><UserRound size={18}/></Link>
        <StorefrontCartLink/>
        <div className="shop-compact-menu"><StorefrontMenu/></div>
      </div>
    </div>
  </header>;
}

export function ShopShell({ seed, activeSegment, children }: { seed: StorefrontSeed; activeSegment?: string; children: ReactNode }) {
  return (
    <section data-collection={activeSegment ?? "all"} className="shop-modern min-h-screen bg-[#f7f9f6] text-[#243b31]">
      <StorefrontHydrator seed={seed} />
      <StorefrontNav />
      {children}
      <StorefrontFooter/>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#657461]">
      <Link href="/shop">Shop</Link>
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-2">
          <ChevronRight className="h-3 w-3" />
          {item.href ? <Link href={item.href}>{item.label}</Link> : <span className="text-[#243b31]">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function ProductCard({ product }: { product: StorefrontProduct }) {
  const image = productImageUrl(product);
  return (
    <article style={{ backgroundColor: "#ffffff" }} className="shop-product-card group overflow-hidden rounded-[18px] border border-[#d6dfcb] bg-white p-3 text-[#243b31] shadow-sm transition hover:-translate-y-0.5 hover:border-[#aebd84] hover:shadow-xl hover:shadow-[#243b31]/10">
      <div style={{ backgroundColor: "#ffffff" }} className="relative overflow-hidden rounded-[16px] bg-white">
        <SaveButton productId={product.id} className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full text-[#526b46] transition hover:bg-white" />
        <Link href={productHref(product)} style={{ backgroundColor: "#ffffff" }} className="grid aspect-[1.24] w-full place-items-center overflow-hidden rounded-[16px] bg-white px-5 py-5">
          {image ? <img src={image} alt={product.name} className="h-full w-full object-contain transition duration-300 group-hover:scale-105" /> : null}
        </Link>
      </div>
      <div className="pt-3">
        <div className="mb-4 flex items-center gap-2">
          {productImages(product).filter(image => image.slug !== "shown" && image.slug !== "as-worn").map((colorway) => (
            <span key={colorway.slug} className={`grid h-9 w-8 place-items-center rounded-md border bg-[#ffffff] shadow-sm ${defaultColorSlug(product) === colorway.slug ? "border-[#526b46]" : "border-[#d6dfcb]"}`}>
              <span className="h-3 w-4 rounded-full" style={{ backgroundColor: colorway.hex }} />
            </span>
          ))}
        </div>
        <Link href={productHref(product)} className="block">
          {product.brand&&<span className="shop-product-brand">{product.brand}</span>}<p className="text-base font-semibold leading-5 text-[#243b31]">{product.name}</p>
          <p className="mt-1 text-[10px] font-black uppercase tracking-[0.08em] text-[#526b46]">{product.category}</p>
        </Link>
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

export function ShopIndex({ seed }: { seed: StorefrontSeed }) {
  const products = activeProducts(seed);
  const collections = [
    { label: "Men", note: "Off-duty, on repeat.", href: "/shop/mens", image: "/storefront/runway/model-1.webp", tone: "slate" },
    { label: "Women", note: "Your own kind of everyday.", href: "/shop/womens", image: "/storefront/runway/womens-models.webp", tone: "lilac" },
    { label: "Kids", note: "Made for the next adventure.", href: "/shop/youth", image: "/storefront/runway/youth-models.webp", tone: "blue" }
  ];
  return (
    <ShopShell seed={seed}>
      <main className="mx-auto max-w-[1760px] px-6 py-7">
        <StorefrontRunway products={products} audience="all" />
        <section className="shop-collections" aria-labelledby="collections-title">
          <div className="shop-section-heading"><h2 id="collections-title">Find your everyday.</h2><p>Different looks. The same easy feeling.</p></div>
          <div className="shop-collection-grid">{collections.map(collection => <Link key={collection.label} href={collection.href} className={`shop-collection-tile ${collection.tone}`}>
            <div className="shop-collection-art"><span><img src={collection.image} alt={`${collection.label}'s everyday outfits`} /></span></div>
            <div className="shop-collection-copy"><div><h3>{collection.label}</h3><p>{collection.note}</p></div><span aria-hidden="true"><ArrowRight size={22}/></span></div>
          </Link>)}</div>
        </section>
        <StorefrontBrands products={products}/>
        <section id="featured" className="mt-10 scroll-mt-32">
          <div className="shop-section-heading"><h2>Good pieces. Great rotation.</h2><Link href="/shop/new-arrivals">Explore all pieces <ArrowRight size={16}/></Link></div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {products.slice(0, 8).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      </main>
    </ShopShell>
  );
}

export function ListingPage({ seed, segment, products }: { seed: StorefrontSeed; segment: string; products: StorefrontProduct[] }) {
  const label = segmentLabel(segment) ?? "Shop";
  const hasRunway = ["mens", "womens", "youth"].includes(segment);
  const collectionCopy: Record<string,string> = {
    sale: "Your everyday favorites. Now 25% off.",
    "new-arrivals": "New pieces. Fresh possibilities.",
    "best-sellers": "The pieces worth coming back for.",
    headwear: "Top off your everyday.",
    accessories: "Small details. Your whole look.",
    drinkware: "Take a good day to go.",
    stickers: "A little personality, anywhere.",
    prints: "Make a little room for something you love."
  };
  const preview = products.filter(product=>productImageUrl(product)).slice(0,3);
  return (
    <ShopShell seed={seed} activeSegment={segment}>
      <main className="mx-auto max-w-[1760px] px-6 py-8">
        {segment === "womens" || segment === "youth" ? <StorefrontCollectionCarousel key={segment} audience={segment} products={products} /> : segment === "mens" ? <StorefrontRunway products={products} /> : null}
        {hasRunway ? <div className="shop-listing-heading"><h2>Shop the pieces.</h2><span>{products.length} pieces to make your own</span></div> : <header className={`shop-listing-hero shop-listing-hero--${segment}`}>
          <div className="shop-listing-intro"><Link href="/shop" className="shop-listing-back">← All collections</Link><h1>{label}</h1><p>{collectionCopy[segment] ?? "Good pieces for your everyday rotation."}</p><a href="#featured" className="shop-listing-explore">Find your next favorite <ArrowRight size={18}/></a></div>
          <div className="shop-listing-preview" aria-label="A few pieces from this collection">{preview.map((product,i)=><Link key={product.id} href={productHref(product)} className={`shop-listing-pick shop-listing-pick--${i}`}><img src={productImageUrl(product)!} alt={product.name}/><span>{product.name}</span></Link>)}</div>
        </header>}
        <FilteredProductGrid products={products} segment={segment} />
      </main>
    </ShopShell>
  );
}

export function ProductDetailPage({ seed, segment, product }: { seed: StorefrontSeed; segment: string; product: StorefrontProduct }) {
  const related = activeProducts(seed).filter((item) => item.id !== product.id && (item.category === product.category || productType(item) === productType(product))).slice(0, 4);
  return (
    <ShopShell seed={seed} activeSegment={segment}>
      <main className="mx-auto max-w-[1760px] px-6 py-8">
        <Breadcrumbs items={[{ label: segmentLabel(segment) ?? product.category, href: `/shop/${segment}` }, { label: product.name }]} />
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
          <ProductGallery product={product} />
          <div className="shop-product-details rounded-md bg-[#243b31] p-6 text-[#f7f9f6]">
            <p className="text-sm font-black text-[#aebd84]">{product.brand&&<span className="shop-detail-brand">{product.brand}</span>}{product.category} / {productType(product)}</p>
            <h1 className="mt-2 text-4xl font-semibold leading-tight">{product.name}</h1>
            <p className="mt-4 text-[#cfd4c2]">{product.description}</p>
            <p className="mt-5 text-3xl font-black text-[#aebd84]">
              <StorefrontPrice product={product}/>
            </p>
            <div className="mt-6"><ProductOptions product={product} sizes={storefrontProductSizes(product)} /></div>
          </div>
        </section>
        {related.length ? (
          <section className="mt-12">
            <h2 className="font-title text-3xl font-black">Related Items</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((item) => <ProductCard key={item.id} product={item} />)}
            </div>
          </section>
        ) : null}
      </main>
    </ShopShell>
  );
}
