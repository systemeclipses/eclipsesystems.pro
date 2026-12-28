import Link from "next/link";
export default function NotFound() {
  return <main className="min-h-[70vh] bg-[#f4eadb] px-6 py-24 text-[#16241c]"><div className="mx-auto max-w-xl"><p className="text-sm text-[#667161]">Eclipse Shop</p><h1 className="mt-4 text-4xl font-medium tracking-tight">We couldn’t find that piece.</h1><p className="mt-4 text-sm leading-relaxed text-[#667161]">This product or collection may no longer be available. There’s more to explore in the shop.</p><div className="mt-7 flex gap-6 text-sm"><Link href="/shop" className="rounded-md bg-[#16241c] px-5 py-3 text-[#f4eadb]">Back to the shop</Link><Link href="/shop/search" className="px-2 py-3">Search products</Link></div></div></main>;
}
