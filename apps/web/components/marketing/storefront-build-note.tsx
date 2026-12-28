import Image from "next/image";
import Link from "next/link";

type BuildNote = {
  title: string; description: string; date: string; readTime: string;
  image: string; imageAlt: string;
  sections: readonly { heading: string; paragraphs: readonly string[] }[];
};

export function StorefrontBuildNote({ post }: { post: BuildNote }) {
  return (
    <main className="min-h-screen bg-white text-[#233d31]" style={{ backgroundColor: "#fff" }}>
      <article>
        <header className="mx-auto grid max-w-[100rem] items-center gap-10 px-5 pb-14 pt-36 md:grid-cols-[1.2fr_0.8fr] md:gap-16 md:px-10 md:pb-20 md:pt-44">
          <div>
            <Link href="/blog" className="inline-flex min-h-9 items-center rounded-full border border-[#cbd8c3] bg-[#eef3e8] px-4 py-2 text-xs font-semibold">Eclipse build notes</Link>
            <h1 className="mt-7 max-w-4xl font-title text-[clamp(3rem,6vw,6.5rem)] leading-[0.94]">{post.title}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#52665a]">{post.description}</p>
            <p className="mt-6 text-sm text-[#52665a]">{post.date}<span className="mx-3" aria-hidden="true">·</span>{post.readTime}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#233d31] px-5 py-3 text-sm font-semibold text-white hover:bg-[#314839]">Try the storefront demo</Link>
              <Link href="/contact?demo=storefront" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#b4c292] bg-[#eef3e8] px-5 py-3 text-sm font-semibold hover:bg-[#e2eacb]">Discuss a storefront</Link>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-[30rem] rounded-[1.75rem] border border-[#cbd8c3] bg-[#eef3e8] p-5 md:p-6">
            <div className="relative mx-auto h-[32rem] max-w-[21rem] overflow-hidden rounded-xl border border-[#cbd8c3] bg-white md:h-[38rem]">
              <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 768px) 336px, 85vw" className="object-contain" />
            </div>
            <figcaption className="mt-4 text-center text-xs leading-5 text-[#52665a]">Actual local-demo screenshot · December 28, 2026<br />Illustrative catalog, not a client project.</figcaption>
          </figure>
        </header>
        <div className="border-y border-[#d4ddcf] bg-[#f5f7f2] px-5 py-5 text-center text-sm leading-6 text-[#52665a]">An Eclipse Systems demonstration · Illustrative catalog · No real payment collected.</div>
        <div className="mx-auto max-w-[57rem] px-5 py-14 md:px-10 md:py-20">
          {post.sections.map(section => (
            <section key={section.heading} className="mb-12 last:mb-0">
              <h2 className="font-title text-3xl leading-tight md:text-4xl">{section.heading}</h2>
              <div className="mt-5 grid gap-5 text-base leading-8 text-[#52665a]">{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>
          ))}
          <aside className="mt-14 rounded-2xl border border-[#cbd8c3] bg-[#eef3e8] p-6 md:p-8">
            <h2 className="font-title text-3xl leading-tight md:text-4xl">Your catalog. Your order process.</h2>
            <p className="mt-4 text-base leading-7 text-[#52665a]">Start with the choices your customers need to make and the work your team needs to fulfill. We can discuss the fit before reviewing scope and price.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact?demo=storefront" className="inline-flex min-h-12 items-center rounded-lg bg-[#233d31] px-5 py-3 text-sm font-semibold text-white hover:bg-[#314839]">Discuss a storefront</Link>
              <Link href="/plans/storefront" className="inline-flex min-h-12 items-center rounded-lg border border-[#b4c292] bg-white px-5 py-3 text-sm font-semibold hover:bg-[#f5f7f2]">Explore the starting point</Link>
            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}
