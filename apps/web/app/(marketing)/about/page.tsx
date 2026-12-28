import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Meet our Birmingham team",
  description: "Meet the people behind Eclipse Systems in the Birmingham area. Custom business workflows, working demonstrations and ClockEclipse employee timekeeping.",
  alternates: { canonical: "/about" },
};

const steps = [
  { title: "Understand the task.", description: "Start with what happens today, who owns the next step and what your current tools already handle. A description or redacted example is enough for the first discussion." },
  { title: "Show a relevant example.", description: "Use a working starting point to make the flow clear. Separate an illustrative demonstration from the access, data and connections a real project would need." },
  { title: "Agree the work.", description: "Review the scope, acceptance checks, price and delivery responsibilities before deciding on a build. Keep later ideas separate from the first useful outcome." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen text-[#233d31]" style={{ backgroundColor: "#fff" }}>
      <section className="bg-[#233d31] px-6 pb-14 pt-32 text-white md:px-12 md:pb-16 md:pt-36">
        <div className="mx-auto grid max-w-[90rem] gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-[#c5d2a4]">Eclipse Systems · Birmingham, Alabama</p>
            <h1 className="mt-6 max-w-4xl font-title text-[clamp(3rem,5.8vw,6rem)] leading-[0.95]">The people<br /><span className="text-[#c5d2a4]">behind Eclipse.</span></h1>
          </div>
          <div>
            <p className="max-w-xl text-lg leading-8 text-[#dce5d7]">We build custom business workflows and the ClockEclipse timekeeping product. Start with the task your team needs to complete.</p>
            <Link href="/contact" className="mt-7 inline-flex min-h-12 items-center rounded-lg bg-[#b4c292] px-5 py-3 text-sm font-semibold text-[#173c30] hover:bg-[#c5d2a4]">Tell us about the task</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[90rem] gap-8 px-6 py-14 md:px-12 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16" aria-labelledby="team-title">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#65734c]">A direct conversation</p>
          <h2 id="team-title" className="mt-4 font-title text-4xl leading-tight md:text-5xl">Talk with our team.</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-[#52665a]">Bring the rough idea, the repeated task or the handoff that needs a closer look. We can discuss which starting point makes sense.</p>
          <a href="mailto:info@eclipsesystems.pro" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold underline decoration-[#b4c292] underline-offset-4">info@eclipsesystems.pro</a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[{ name: "Garrett Helmers", phone: "(205) 955–4028", href: "tel:+12059554028" }, { name: "John Wittig", phone: "(205) 470–2455", href: "tel:+12054702455" }].map(person => (
            <article key={person.name} className="flex flex-col justify-between rounded-2xl border border-[#cbd8c3] bg-[#f5f7f2] p-6 md:p-8">
              <div><p className="text-xs text-[#65734c]">Eclipse Systems</p><h3 className="mt-4 font-title text-3xl leading-tight">{person.name}</h3></div>
              <a href={person.href} className="mt-8 inline-flex min-h-12 w-fit items-center rounded-lg bg-[#233d31] px-4 py-3 text-sm font-semibold text-white hover:bg-[#314839]">{person.phone}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#d4ddcf] bg-[#f5f7f2] px-6 py-14 md:px-12 md:py-20" aria-labelledby="process-title">
        <div className="mx-auto max-w-[90rem]">
          <h2 id="process-title" className="font-title text-4xl leading-tight md:text-5xl">A clear way to start.</h2>
          <div className="mt-9 grid gap-7 md:grid-cols-3">{steps.map(step => <article key={step.title} className="border-t-2 border-[#b4c292] pt-6"><h3 className="text-xl font-semibold">{step.title}</h3><p className="mt-4 text-base leading-7 text-[#52665a]">{step.description}</p></article>)}</div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[90rem] gap-10 px-6 py-14 md:px-12 md:py-20 lg:grid-cols-2" aria-labelledby="proof-title">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#65734c]">See the work</p>
          <h2 id="proof-title" className="mt-4 font-title text-4xl leading-tight md:text-5xl">Examples you can explore.</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#52665a]">Our own demonstrations make the possibilities concrete. They use illustrative records and are separate from a commissioned customer project.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/blog/storefront-outfit-to-bag" className="inline-flex min-h-12 items-center rounded-lg bg-[#233d31] px-5 py-3 text-sm font-semibold text-white hover:bg-[#314839]">Read the storefront build note</Link><Link href="/workflow-review" className="inline-flex min-h-12 items-center rounded-lg border border-[#b4c292] px-5 py-3 text-sm font-semibold hover:bg-[#eef3e8]">Review a workflow</Link></div>
        </div>
        <aside className="rounded-2xl border border-[#cbd8c3] bg-[#eef3e8] p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#65734c]">Our timekeeping product</p>
          <h2 className="mt-4 font-title text-4xl leading-tight">ClockEclipse</h2>
          <p className="mt-5 text-base leading-7 text-[#52665a]">Our payroll-operations experience shaped a product for employee hours, schedules, time off and a clearer review before the payroll handoff. ClockEclipse has its own published plans and product walkthrough.</p>
          <a href="https://clockeclipse.com/product" className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-[#233d31] px-5 py-3 text-sm font-semibold text-white hover:bg-[#314839]">Explore ClockEclipse</a>
        </aside>
      </section>
    </main>
  );
}
