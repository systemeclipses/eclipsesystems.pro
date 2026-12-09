import type { Metadata } from "next";
import type { ReactNode } from "react";

/** Public sample workspaces stay usable without becoming service landing pages. */
export const metadata: Metadata = {
  title: { absolute: "Interactive Demo | Eclipse Systems" },
  description: "Explore an Eclipse Systems demonstration workspace with fictional sample records.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function EnvironmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
