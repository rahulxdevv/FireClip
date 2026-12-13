import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { MarketingShell } from "@/components/marketing-shell";
import { GUIDES } from "@/lib/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = GUIDES.find((g) => g.slug === slug);
  if (!article) notFound();

  const related = GUIDES.filter((g) => g.slug !== slug).slice(0, 3);

  return (
    <MarketingShell>
      <article className="bg-white py-14 sm:py-20">
        <div className="pc-wrap max-w-[780px]">
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#475569] hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-4 w-4" />
            All guides
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#FFF2E8] px-3 py-1 text-[12px] font-bold text-[#C2560A]">
              {article.cat}
            </span>
            <span className="inline-flex items-center gap-1 text-[12.5px] text-[#64748B]">
              <Clock className="h-3.5 w-3.5" />
              {article.time} · Updated {article.updated}
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(30px,4vw,46px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0F172A]">
            {article.title}
          </h1>
          <p className="mt-4 text-[18px] leading-relaxed text-[#475569]">{article.desc}</p>

          <div className="mt-10 space-y-8 pt-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-[22px] font-extrabold text-[#0F172A]">{section.heading}</h2>
                {section.body.map((p, i) => (
                  <p key={i} className="text-[15.5px] leading-relaxed text-[#0F172A]">
                    {p}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-3 space-y-2 rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[14.5px] text-[#0F172A]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F8A57]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[#0F172A] p-7 text-white">
            <div>
              <h3 className="text-[19px] font-extrabold">Try this workflow in FireClip</h3>
              <p className="mt-1 text-[13.5px] text-[#94A3B8]">
                Paste a link, pick a caption style, and export 1080p clips.
              </p>
            </div>
            <Link href="/dashboard" className="pc-btn pc-btn-primary h-[44px] px-5 text-[14px]">
              Open dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14">
            <h2 className="mb-4 text-[18px] font-extrabold text-[#0F172A]">Keep reading</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/guides/${r.slug}`}
                  className="rounded-[18px] bg-[#F8FAFC] p-4 transition-colors hover:bg-white"
                >
                  <span className="text-[11px] font-bold text-[#C2560A]">{r.cat}</span>
                  <h3 className="mt-1 text-[14.5px] font-extrabold leading-snug text-[#0F172A]">
                    {r.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </MarketingShell>
  );
}
