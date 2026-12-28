import { StorefrontCart } from "@/components/app/storefront-cart";
import { ShopShell } from "@/components/app/storefront-pages";
import { getStorefrontSeed } from "@/lib/storefront-db";

export const dynamic = "force-dynamic";

export default async function CartPage() {
  const seed = await getStorefrontSeed();
  return <ShopShell seed={seed}><main className="mx-auto max-w-[1760px] px-6 py-7"><StorefrontCart /></main></ShopShell>;
}
