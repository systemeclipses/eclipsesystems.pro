import { StorefrontConfirmation } from "@/components/app/storefront-customer-pages";
import { ShopShell } from "@/components/app/storefront-pages";
import { getStorefrontSeed } from "@/lib/storefront-db";

export const dynamic = "force-dynamic";

export default async function Page() {
  const seed = await getStorefrontSeed();
  return <ShopShell seed={seed}><main className="mx-auto max-w-[1760px] px-6 py-7"><StorefrontConfirmation /></main></ShopShell>;
}
