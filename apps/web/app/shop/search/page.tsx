import Link from "next/link";
import { ShopShell, ProductCard, activeProducts } from "@/components/app/storefront-pages";
import { getStorefrontSeed } from "@/lib/storefront-db";
import styles from "@/components/app/storefront-customer-pages.module.css";
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }: { searchParams: { q?: string } }) {
  const seed = await getStorefrontSeed();
  const query = typeof searchParams.q === "string" ? searchParams.q.trim().slice(0, 100) : "";
  const products=activeProducts(seed);
  const brandMatches=query?products.filter(product=>product.brand?.toLowerCase()===query.toLowerCase()):[];
  const results = query ? (brandMatches.length?brandMatches:products.filter(product => `${product.brand ?? ""} ${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query.toLowerCase()))) : [];
  return <ShopShell seed={seed}><main className="mx-auto max-w-[1760px] px-6 py-7"><div className={styles.page}><header className={styles.heading}><h1>Find a piece</h1><p>{query ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query}”` : "Search by product, style, or collection."}</p></header><form action="/shop/search" className="mb-8 flex max-w-xl gap-3"><label className="sr-only" htmlFor="shop-search">Search products</label><input id="shop-search" name="q" defaultValue={query} maxLength={100} placeholder="Try a tee, hoodie, or bag" className="h-12 min-w-0 flex-1 rounded-md border border-[#c7cebf] bg-white px-4 text-sm" /><button type="submit" className={styles.primary}>Search</button></form>{results.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{results.map(product => <ProductCard key={product.id} product={product} />)}</div> : <div className={styles.empty}><h2>{query ? "No pieces found" : "What are you looking for?"}</h2><p>{query ? "Try a different word, or explore one of the collections." : "Start with a product name above, or browse the collection."}</p><Link href="/shop">Browse the collection</Link><Link href="/shop/new-arrivals">See new arrivals</Link></div>}</div></main></ShopShell>;
}
