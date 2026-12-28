import Link from "next/link";

/** Context for public sample workspaces, including visitors arriving directly. */
export function DemoContextNote({ packageHref }: { packageHref: string }) {
  return (
    <aside aria-label="Demonstration context" className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cbd8c3] bg-[#eef3e8] px-4 py-3 text-[#233d31] lg:px-6">
      <p className="text-xs leading-5"><strong className="font-semibold">Interactive demo</strong><span className="mx-2" aria-hidden="true">·</span>Names and figures are illustrative.</p>
      <Link href={packageHref} className="inline-flex min-h-9 items-center rounded-md bg-[#233d31] px-3 py-2 text-xs font-semibold text-white hover:bg-[#314839] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526a52]">Explore this package</Link>
    </aside>
  );
}
