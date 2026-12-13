import { MarketingShell } from "@/components/marketing-shell";

const UPDATES = [
  {
    date: "Dec 2026",
    title: "PeakCut-inspired full redesign, 11 caption styles & free tools hub",
    items: [
      "Warm espresso (#0F172A) sidebar with rounded crisp white workspace canvas and #FF8B33 orange brand signal.",
      "Added 11 ready-made caption styles and layouts: Bounce, Hype, Clean, Box, Fill, One word, Minimal, Full screen, Podcast split, Stand-up, and Cam on top.",
      "Launched new public pages: /pricing, /compare, /faq, /guides, /changelog, and 6 interactive free tools at /tools.",
      "Added Brand Kits manager (/brand-kits) with custom kit creation and default selection.",
    ],
  },
  {
    date: "Nov 2026",
    title: "Live stream clipping & campaign workflows",
    items: [
      "Added rolling live stream recording with loudness and transcript peak detection.",
      "Launched Campaigns manager with auto watermark, logo and #ad hashtag rules.",
      "Improved clip editor timeline, preview player and FFmpeg export reliability.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <MarketingShell>
      <section className="bg-white py-16 sm:py-20">
        <div className="pc-wrap max-w-[780px]">
          <div className="text-center">
            <span className="inline-flex rounded-full bg-[#FFF2E8] px-3.5 py-1 text-[12.5px] font-bold text-[#C2560A]">
              What&apos;s new
            </span>
            <h1 className="mt-4 font-display text-[clamp(32px,4.4vw,52px)] font-extrabold tracking-[-0.04em] text-[#0F172A]">
              Changelog
            </h1>
          </div>

          <div className="mt-12 space-y-6">
            {UPDATES.map((u) => (
              <article key={u.date} className="rounded-[22px] border border-[#CBD5E1] bg-[#F8FAFC] p-7">
                <span className="rounded-full bg-[#FF8B33] px-3 py-1 text-[12px] font-bold text-[#1A120C]">
                  {u.date}
                </span>
                <h2 className="mt-3 text-[22px] font-extrabold text-[#0F172A]">{u.title}</h2>
                <ul className="mt-4 space-y-2 text-[14.5px] text-[#475569]">
                  {u.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8B33]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
