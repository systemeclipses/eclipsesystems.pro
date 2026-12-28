import type { Metadata } from "next";
import type { ReactNode } from "react";

// This catalog demonstrates shopping flows; it does not fulfill retail orders.
// The business-facing /plans/storefront and /demos pages remain searchable.
export const metadata: Metadata = {
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function ShopDemoLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
