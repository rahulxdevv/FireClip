"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { MarketingShell } from "@/components/marketing-shell";

const PLANS = [
  {
    name: "Free",
    monthly: "$0",
    yearly: "$0",
    yearlyNote: "Self-hosted or 1 trial video",
    credits: "1 video (up to 1 h)",
    cta: "Start free",
    href: "/register",
    features: ["AI clipping & Virality Score", "11 caption styles + Hinglish", "1080p MP4, no watermark", "Free re-renders", "1 brand kit"],
  },
  {
    name: "Starter",
    monthly: "$9",
    yearly: "$6",
    yearlyNote: "$72/yr · 7,200 credits",
    credits: "600 credits / mo",
    cta: "Choose Starter",
    href: "/register",
    features: ["Up to 2 h video length", "Kept forever (no 5-day expiry)", "1-month credit rollover", "Credit pack top-ups", "Free re-renders"],
  },
  {
    name: "Creator",
    monthly: "$19",
    yearly: "$9.50",
    yearlyNote: "$114/yr · 18,000 credits",
    credits: "1,500 credits / mo",
    cta: "Choose Creator",
    href: "/register",
    highlight: true,
    features: ["Up to 4 h video · 2 concurrent", "1 live stream clipped 24/7", "Auto post & scheduler", "3 brand kits", "Instant 30 s live clip"],
  },
  {
    name: "Pro",
    monthly: "$39",
    yearly: "$19.50",
    yearlyNote: "$234/yr · 48,000 credits",
    credits: "4,000 credits / mo",
    cta: "Choose Pro",
    href: "/register",
    features: ["Up to 6 h video · 3 concurrent", "3 live streams at once", "Full Studio layers (music/SFX)", "Campaign clipping & watermarks", "Unlimited brand kits"],
  },
];

const MATRIX = [
  { label: "AI clipping & Virality Score", vals: [true, true, true, true] },
  { label: "11 caption styles + translation + Hinglish", vals: [true, true, true, true] },
  { label: "Watermark-free 1080p MP4", vals: [true, true, true, true] },
  { label: "Free clip re-renders", vals: [true, true, true, true] },
  { label: "Clip retention", vals: ["5 days", "Kept", "Kept", "Kept"] },
  { label: "Max video length", vals: ["1 h", "2 h", "4 h", "6 h"] },
  { label: "Brand kits", vals: ["1", "1", "3", "Unlimited"] },
  { label: "24/7 Live stream clipping", vals: [false, false, "1 stream", "3 streams"] },
  { label: "Auto post & social scheduler", vals: [false, false, true, true] },
  { label: "Studio (music, SFX, overlays)", vals: [false, false, false, true] },
  { label: "Campaign clipping (logo, #ad tags)", vals: [false, false, false, true] },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(true);

  return (
    <MarketingShell>
      <section className="bg-white py-16 sm:py-20">
        <div className="pc-wrap">
          <div className="mx-auto max-w-[680px] text-center">
            <span className="inline-flex rounded-full bg-[#FFF2E8] px-3.5 py-1 text-[12.5px] font-bold text-[#C2560A]">
              7-day free trial on paid plans · Self-hosted always free
            </span>
            <h1 className="mt-4 font-display text-[clamp(34px,4.5vw,56px)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#0F172A]">
              Pick the plan that matches how much you clip
            </h1>
            <p className="mt-4 text-[17px] text-[#475569]">
              1 credit = 1 min of video or live stream recorded · 2 credits per min of clip made · Unused credits roll over 1 month.
            </p>
            <div className="mt-7 inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] p-1">
              <button
                type="button"
                onClick={() => setYearly(false)}
                className={`rounded-full px-5 py-2 text-[14px] font-bold transition-colors ${!yearly ? "bg-[#0F172A] text-white" : "text-[#475569]"}`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setYearly(true)}
                className={`rounded-full px-5 py-2 text-[14px] font-bold transition-colors ${yearly ? "bg-[#FF8B33] text-[#1A120C]" : "text-[#475569]"}`}
              >
                Yearly (save up to 50%)
              </button>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col rounded-[24px] border p-6 ${
                  plan.highlight ? "border-[#FF8B33] bg-[#FFF2E8]" : "border-[#CBD5E1] bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-[20px] font-extrabold text-[#0F172A]">{plan.name}</h2>
                  {plan.highlight ? (
                    <span className="rounded-full bg-[#FF8B33] px-2.5 py-0.5 text-[11px] font-bold text-[#1A120C]">
                      Most popular
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 font-display text-[42px] font-extrabold leading-none tracking-[-0.04em] text-[#0F172A]">
                  {yearly ? plan.yearly : plan.monthly}
                  <span className="text-[15px] font-semibold text-[#475569]">/mo</span>
                </p>
                <p className="mt-1.5 text-[12.5px] font-semibold text-[#C2560A]">
                  {plan.credits}
                </p>
                <p className="mt-0.5 text-[12px] text-[#475569]">{plan.yearlyNote}</p>
                <ul className="mt-6 flex-1 space-y-2.5 text-[13.5px] text-[#0F172A]">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F8A57]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`mt-7 pc-btn h-[48px] w-full rounded-[14px] text-[14.5px] ${
                    plan.highlight ? "pc-btn-primary" : "pc-btn-dark"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          {/* Full Matrix */}
          <div className="mt-16 overflow-x-auto rounded-[24px] bg-white">
            <table className="w-full min-w-[680px] text-left text-[14px]">
              <thead className="bg-[#F8FAFC]">
                <tr>
                  <th className="px-6 py-4 font-bold text-[#0F172A]">Feature</th>
                  <th className="px-4 py-4 text-center font-bold text-[#0F172A]">Free</th>
                  <th className="px-4 py-4 text-center font-bold text-[#0F172A]">Starter</th>
                  <th className="px-4 py-4 text-center font-bold text-[#C2560A]">Creator</th>
                  <th className="px-4 py-4 text-center font-bold text-[#0F172A]">Pro</th>
                </tr>
              </thead>
              <tbody className="">
                {MATRIX.map((row) => (
                  <tr key={row.label}>
                    <td className="px-6 py-3.5 font-medium text-[#0F172A]">{row.label}</td>
                    {row.vals.map((val, i) => (
                      <td key={i} className="px-4 py-3.5 text-center">
                        {val === true ? (
                          <Check className="mx-auto h-4 w-4 text-[#0F8A57]" />
                        ) : val === false ? (
                          <Minus className="mx-auto h-4 w-4 text-[#C8BDB4]" />
                        ) : (
                          <span className="text-[13px] font-semibold text-[#0F172A]">{val}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
