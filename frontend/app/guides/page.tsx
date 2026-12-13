"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { MarketingShell } from "@/components/marketing-shell";
import { GUIDES } from "@/lib/guides";

const CATEGORIES = ["All", "Streaming", "Clipping campaigns", "Podcasts", "Shorts growth", "Buying guide"];

export default function GuidesPage() {
  const [activeCat, setActiveCat] = useState("All");
  const filtered = activeCat === "All" ? GUIDES : GUIDES.filter((g) => g.cat === activeCat);

  return (
    <MarketingShell>
      <section className="bg-white py-16 sm:py-20">
        <div className="pc-wrap">
          <div className="mx-auto max-w-[660px] text-center">
            <span className="inline-flex rounded-full bg-[#FFF2E8] px-3.5 py-1 text-[12.5px] font-bold text-[#C2560A]">
              Guides
            </span>
            <h1 className="mt-4 font-display text-[clamp(32px,4.4vw,52px)] font-extrabold tracking-[-0.04em] text-[#0F172A]">
              Playbooks for clippers &amp; creators
            </h1>
            <div className="mt-7 flex flex-wrap justify-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-bold transition-colors ${
                    activeCat === cat
                      ? "bg-[#FF8B33] text-[#1A120C]"
                      : "border border-[#CBD5E1] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="flex flex-col rounded-[22px] border border-[#CBD5E1] bg-[#F8FAFC] p-6 transition-colors hover:border-[#94A3B8] hover:bg-white"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FFF2E8] px-3 py-1 text-[11.5px] font-bold text-[#C2560A]">
                    {g.cat}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-[#64748B]">
                    <Clock className="h-3.5 w-3.5" />
                    {g.time}
                  </span>
                </div>
                <h2 className="mt-4 text-[19px] font-extrabold leading-snug text-[#0F172A]">
                  {g.title}
                </h2>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#475569]">{g.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#C2560A]">
                  <BookOpen className="h-3.5 w-3.5" />
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
