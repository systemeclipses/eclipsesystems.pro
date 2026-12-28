import { notFound, redirect } from "next/navigation";
import { getStorefrontSeed } from "@/lib/storefront-db";
import { productHref } from "@/lib/storefront-taxonomy";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: { id: string } }) {
  const seed = await getStorefrontSeed();
  const product = seed.products.find(product => product.id === params.id && product.status === "active");
  if (!product) notFound();
  redirect(productHref(product));
}
