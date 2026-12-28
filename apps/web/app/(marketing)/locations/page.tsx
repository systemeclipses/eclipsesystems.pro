import type { Metadata } from "next";
import Link from "next/link";
import { loadLocations } from "@/lib/seo/content";
import { PublicPageHero, PublicSectionHeading } from "@/components/marketing/public-page";

export const metadata: Metadata = {
  alternates: { canonical: "/locations" },
  title: "Custom Software for Birmingham & Central Alabama",
  description: "Custom business software for Birmingham and Central Alabama: portals, operations, CRM, workflow automation, dashboards and integrations."
};

export default async function LocationsPage() {
  const locations = await loadLocations();
  return (
    <main className="min-h-screen text-[#233d31]" style={{ backgroundColor: "#fff" }}>
      <PublicPageHero
        eyebrow="Birmingham, Alabama"
        title="Custom software for Birmingham."
        description="A customer request, an approval, an order—or the task your team keeps chasing. Start with one workflow, check what your current tools already do, and agree the scope before building."
        image="/media/generated/heroes/local-business.jpg"
        imageAlt="Illustrative business team coordinating work"
        contentTopClassName="pt-28 md:pt-36"
        overlayClassName="bg-[#0b140e]/70"
        points={["One useful workflow", "Working examples", "Scope before a quote"]}
        actions={<><Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#b4c292] px-5 py-3 text-sm font-semibold text-[#173c30] hover:bg-[#c5d2a4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Discuss your workflow</Link><Link href="/demos" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/50 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">See working examples</Link></>}
      />
      <section className="mx-auto grid max-w-[90rem] gap-8 px-6 py-14 md:px-12 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16" aria-labelledby="start-title">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#65734c]">A practical first step</p>
          <h2 id="start-title" className="mt-4 max-w-2xl font-title text-4xl leading-tight md:text-5xl">Bring the task.<br />Make the next step clear.</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#52665a]">Tell us what starts the work, who takes it next and where it gets held up. A description or redacted example is enough for the first conversation. Leave out employee records, customer details and credentials.</p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#52665a]">The answer might be a clearer process, configuration in your current tool, an existing Eclipse starting point or a scoped custom build. We separate those options before quoting work.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link href="/workflow-review" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#233d31] px-5 py-3 text-sm font-semibold text-white hover:bg-[#314839]">Try the free workflow review</Link><Link href="/pricing" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#b4c292] px-5 py-3 text-sm font-semibold hover:bg-[#eef3e8]">How we scope a project</Link></div>
        </div>
        <aside className="rounded-2xl border border-[#cbd8c3] bg-[#eef3e8] p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#65734c]">Explore the work</p>
          <h2 className="mt-4 font-title text-3xl leading-tight">From a look to the bag.</h2>
          <p className="mt-4 text-base leading-7 text-[#52665a]">Our storefront build note shows the choices behind the outfit carousel, size selection and shared bag. It is our own illustrative demo, separate from a commissioned customer project.</p>
          <Link href="/blog/storefront-outfit-to-bag" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#233d31] px-5 py-3 text-sm font-semibold text-white hover:bg-[#314839]">Read the build note</Link>
          <div className="mt-7 border-t border-[#cbd8c3] pt-6"><p className="text-sm leading-6 text-[#52665a]">Garrett Helmers and John Wittig are the people behind Eclipse Systems.</p><Link href="/about" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold underline decoration-[#9cad7c] underline-offset-4">Meet our team</Link></div>
        </aside>
      </section>
      <section className="border-t border-[#d4ddcf] bg-[#f5f7f2] px-6 py-14 md:px-12 md:py-20">
      <div className="mx-auto max-w-[90rem]">
      <PublicSectionHeading eyebrow="Our service area" title="Birmingham and Central Alabama." description="Local workflow conversations, with online collaboration available. Service coverage does not imply a separate office in every community." />
      <div className="mt-9 grid gap-5">
        {locations.map((location) => (
          <Link key={location.slug} href={`/locations/${location.slug}`} className="rounded-2xl border border-[#cbd8c3] bg-white p-7 transition hover:border-[#8b9d70] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#314839]">
            <h2 className="font-title text-4xl leading-none">{location.city}, {location.state}</h2>
            <p className="mt-4 text-sm font-semibold leading-6 text-[#314839]">{location.description}</p>
          </Link>
        ))}
      </div>
      </div>
      </section>
    </main>
  );
}
