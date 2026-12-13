import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { MarketingShell } from "@/components/marketing-shell";

const ROWS = [
  { feature: "24/7 Live stream clipping (Twitch, Kick, YouTube)", us: "Built-in", them: "VODs only" },
  { feature: "Instant 'Clip last 30s' while live", us: true, them: false },
  { feature: "Loudness + chat velocity + transcript signals", us: true, them: "Transcript only" },
  { feature: "Auditable Virality Score with written reason", us: true, them: "Black-box score" },
  { feature: "Free re-renders after editing trim/captions", us: "Always free", them: "Uses credits" },
  { feature: "11 caption styles + Hinglish support", us: true, them: "Limited" },
  { feature: "Campaign logo, @watermark & #ad auto-stamping", us: true, them: false },
  { feature: "Self-hostable with your own AI keys", us: true, them: false },
];

export default function ComparePage() {
  return (
    <MarketingShell>
      <section className="bg-white py-16 sm:py-20">
        <div className="pc-wrap">
          <div className="mx-auto max-w-[680px] text-center">
            <span className="inline-flex rounded-full bg-[#FFF2E8] px-3.5 py-1 text-[12.5px] font-bold text-[#C2560A]">
              Comparison
            </span>
            <h1 className="mt-4 font-display text-[clamp(32px,4.4vw,52px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0F172A]">
              FireClip next to video-only clip makers
            </h1>
            <p className="mt-4 text-[16.5px] text-[#475569]">
              Most AI clippers wait until a stream ends. FireClip clips live broadcasts as they happen, explains every score, and never charges twice to re-render.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-[920px] overflow-x-auto rounded-[24px] bg-white">
            <table className="w-full min-w-[620px] text-left text-[14.5px]">
              <thead className="bg-[#F8FAFC]">
                <tr>
                  <th className="px-6 py-4 font-bold text-[#0F172A]">Capability</th>
                  <th className="px-6 py-4 text-center font-extrabold text-[#C2560A]">FireClip</th>
                  <th className="px-6 py-4 text-center font-bold text-[#475569]">Video-only clip makers</th>
                </tr>
              </thead>
              <tbody className="">
                {ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-4 font-medium text-[#0F172A]">{row.feature}</td>
                    <td className="px-6 py-4 text-center">
                      {row.us === true ? (
                        <Check className="mx-auto h-5 w-5 text-[#0F8A57]" />
                      ) : (
                        <span className="rounded-full bg-[#FFF2E8] px-3 py-1 text-[12.5px] font-bold text-[#C2560A]">
                          {row.us}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center text-[#475569]">
                      {row.them === false ? (
                        <Minus className="mx-auto h-5 w-5 text-[#C8BDB4]" />
                      ) : (
                        <span className="text-[13px]">{row.them}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 text-center">
            <Link href="/register" className="pc-btn pc-btn-primary">
              Try FireClip free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
