"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Avatar from "boring-avatars";
import {
  ArrowUpRight,
  CalendarClock,
  Check,
  ChevronDown,
  Clapperboard,
  Flame,
  Link2,
  Megaphone,
  Radio,
  Scissors,
  Type,
  Zap,
} from "lucide-react";
import { FaInstagram, FaTiktok, FaTwitch, FaYoutube } from "react-icons/fa6";
import { SiKick } from "react-icons/si";
import { Logo } from "@/components/logo";
import { MarketingFooter } from "@/components/marketing-shell";

const ARC_CARDS = [
  {
    id: "score",
    angle: "-rotate-6 translate-y-6 scale-[0.9] opacity-90",
    bg: "bg-[#181818] text-white ring-1 ring-white/10",
    hidden: "hidden xl:flex",
    content: (
      <div className="flex h-full flex-col justify-between p-4">
        <span className="text-[11px] font-medium text-[#A1A1AA]">Virality Score</span>
        <div className="flex h-16 items-end gap-1.5">
          {[35, 55, 42, 78, 65, 96, 82].map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-t-sm ${i === 5 ? "bg-[#F26E24]" : "bg-white/15"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <span className="font-mono text-[13px] font-semibold text-white">96 / 100 peak</span>
      </div>
    ),
  },
  {
    id: "live",
    angle: "-rotate-3 translate-y-2 scale-[0.95]",
    bg: "bg-[#181818] text-white ring-1 ring-white/10",
    hidden: "hidden md:flex",
    content: (
      <div className="flex h-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FF6B6B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B6B] animate-live-dot" />
            Live buffer
          </span>
          <span className="font-mono text-[10px] text-[#71717A]">24/7</span>
        </div>
        <div className="space-y-2">
          <div className="h-1.5 w-full rounded-full bg-white/10"><div className="h-1.5 w-4/5 rounded-full bg-[#F26E24]" /></div>
          <div className="h-1.5 w-full rounded-full bg-white/10"><div className="h-1.5 w-3/5 rounded-full bg-[#34D399]" /></div>
          <div className="h-1.5 w-full rounded-full bg-white/10"><div className="h-1.5 w-11/12 rounded-full bg-[#FF9A56]" /></div>
        </div>
        <span className="text-[11px] text-[#A1A1AA]">Loudness + chat spikes</span>
      </div>
    ),
  },
  {
    id: "center",
    angle: "rotate-0 translate-y-0 scale-100",
    bg: "bg-[#F26E24] text-[#111111]",
    hidden: "flex",
    content: (
      <div className="flex h-full flex-col justify-between p-5">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] text-[#F26E24]">
          <Scissors className="h-3.5 w-3.5" />
        </span>
        <p className="font-display text-[17px] font-semibold leading-snug tracking-[-0.02em]">
          Clips built from audio peaks, chat bursts, and hooks
        </p>
        <span className="font-mono text-[11px] font-semibold text-[#111111]/75">9:16 · 1080p MP4</span>
      </div>
    ),
  },
  {
    id: "caption",
    angle: "rotate-3 translate-y-2 scale-[0.95]",
    bg: "bg-[#181818] text-white ring-1 ring-white/10",
    hidden: "hidden md:flex",
    content: (
      <div className="flex h-full flex-col justify-between p-4 text-center">
        <span className="self-start rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#D4D4D8]">
          Bounce style
        </span>
        <p className="text-[16px] font-bold uppercase leading-tight tracking-tight">
          HE JUST <span className="rounded bg-[#F26E24] px-1.5 text-[#111111]">WON</span> IT
        </p>
        <span className="text-[11px] text-[#A1A1AA]">11 ready-made presets</span>
      </div>
    ),
  },
  {
    id: "export",
    angle: "rotate-6 translate-y-6 scale-[0.9] opacity-90",
    bg: "bg-[#181818] text-white ring-1 ring-white/10",
    hidden: "hidden xl:flex",
    content: (
      <div className="flex h-full flex-col justify-between p-4">
        <span className="text-[11px] font-medium text-[#A1A1AA]">Export queue</span>
        <p className="font-mono text-[28px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-white">
          1080p
        </p>
        <span className="text-[11px] font-medium text-[#34D399]">Zero watermarks</span>
      </div>
    ),
  },
];

const FEATURES = [
  { icon: Radio, title: "Live stream clipping", desc: "Monitor public Twitch, Kick, and YouTube channels and capture highlights while live." },
  { icon: Flame, title: "Virality scoring", desc: "Every clip gets a 0–100 score and a plain-English reason so picks are easy to audit." },
  { icon: Type, title: "11 caption styles", desc: "Bounce, Hype, Clean, Box, Fill, One word, Minimal, Full screen, Podcast split, Stand-up, Cam on top." },
  { icon: Clapperboard, title: "Timeline editor", desc: "Trim start and end points, adjust framing, rewrite hooks, and re-render for free." },
  { icon: CalendarClock, title: "Auto post & schedule", desc: "Space finished vertical clips across YouTube Shorts, Instagram Reels, and TikTok." },
  { icon: Megaphone, title: "Campaign automation", desc: "Apply campaign watermarks, logos, mentions, and #ad tags per streamer automatically." },
];

const FAQ_ITEMS = [
  { q: "Which video sources are supported?", a: "Paste public YouTube, Twitch, or Kick URLs, or upload local MP4, MOV, MKV, WebM, and audio files directly." },
  { q: "Do I need a paid AI key?", a: "No. FireClip includes an offline transcript scorer and Whisper transcription. Connect OpenAI, Anthropic, Gemini, Groq, or Ollama anytime." },
  { q: "Are re-renders free?", a: "Yes. Changing trims, captions, hooks, or layouts and re-rendering never costs extra." },
  { q: "Can I self-host everything?", a: "Yes. Run locally with Python, Node, and FFmpeg or deploy with the included Docker Compose stack." },
];

export default function HomePage() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [yearly, setYearly] = useState(true);

  function handleQuickClip(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = url.trim();
    router.push(trimmed ? `/upload?tab=url&url=${encodeURIComponent(trimmed)}` : "/register");
  }

  return (
    <div className="min-h-screen bg-[#111111] text-[#F4F4F5]">
      {/* HERO SLAB with generated warm golden-amber/orange atmospheric clouds */}
      <div className="mx-auto max-w-[1400px] px-3 pt-3 sm:px-5 sm:pt-5">
        <section className="relative overflow-hidden rounded-[28px] bg-[#141210] px-6 pb-14 pt-5 sm:px-10 sm:pb-16">
          <img
            src="/hero-bg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111111]/75 via-[#111111]/35 to-[#111111]/70"
          />

          {/* Inside-Hero Navbar */}
          <header className="relative z-10 mx-auto flex max-w-[1200px] items-center justify-between gap-4">
            <Link href="/" className="shrink-0">
              <Logo size={28} variant="light" />
            </Link>
            <nav className="hidden items-center gap-7 text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/85 md:flex">
              <Link href="/" className="hover:text-white">Home</Link>
              <Link href="/#features" className="hover:text-white">Features</Link>
              <Link href="/tools" className="hover:text-white">Tools</Link>
              <Link href="/pricing" className="hover:text-white">Pricing</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="hidden text-[12.5px] font-medium uppercase tracking-[0.05em] text-white/90 hover:text-white sm:inline"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="btn-3d-primary inline-flex h-9 items-center justify-center rounded-full px-5 text-[12px] font-bold uppercase tracking-[0.04em]"
              >
                Get started
              </Link>
            </div>
          </header>

          {/* Centered Headline + Subhead + Actions */}
          <div className="relative z-10 mx-auto mt-14 max-w-[780px] text-center sm:mt-20">
            <h1 className="font-display text-[clamp(38px,5.8vw,68px)] font-medium leading-[1.04] tracking-[-0.04em] text-white">
              Clip every moment with
              <br />
              AI and precision
            </h1>
            <p className="mx-auto mt-5 max-w-[500px] text-[15px] leading-relaxed text-white/80">
              Turn long Twitch, Kick, and YouTube streams into captioned vertical shorts with auditable virality scores and instant scheduling.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex h-11 items-center justify-center rounded-full bg-white/10 px-6 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Open studio
              </Link>
              <Link
                href="/register"
                className="btn-3d-primary inline-flex h-11 items-center gap-2 rounded-full py-1 pl-5 pr-1.5 text-[12.5px] font-bold uppercase tracking-[0.04em]"
              >
                Get started
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-[#F26E24]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>

          {/* Curved Pure-Code 3D Card Arc */}
          <div className="relative z-10 mx-auto mt-14 flex max-w-[1160px] items-center justify-center gap-3 sm:gap-4">
            {ARC_CARDS.map((card) => (
              <div
                key={card.id}
                className={`${card.hidden} ${card.angle} ${card.bg} h-[185px] w-[205px] shrink-0 flex-col overflow-hidden rounded-[20px] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.65)]`}
              >
                {card.content}
              </div>
            ))}
          </div>

          <p className="relative z-10 mt-8 text-center text-[12.5px] font-medium text-white/75">
            Self-hosted · Zero watermarks · Free re-renders · Bring your own AI keys
          </p>
        </section>
      </div>

      {/* PLATFORM LOGO STRIP */}
      <section className="py-10">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 text-[13.5px] font-medium text-[#71717A]">
          <span className="inline-flex items-center gap-2 text-[#A1A1AA]"><FaYoutube className="h-4 w-4 text-[#FF0000]" /> YouTube Shorts</span>
          <span className="inline-flex items-center gap-2 text-[#A1A1AA]"><FaTwitch className="h-4 w-4 text-[#9146FF]" /> Twitch Live</span>
          <span className="inline-flex items-center gap-2 text-[#A1A1AA]"><SiKick className="h-4 w-4 text-[#53FC18]" /> Kick Streams</span>
          <span className="inline-flex items-center gap-2 text-[#A1A1AA]"><FaInstagram className="h-4 w-4 text-[#E4405F]" /> Instagram Reels</span>
          <span className="inline-flex items-center gap-2 text-[#A1A1AA]"><FaTiktok className="h-3.5 w-3.5 text-white" /> TikTok</span>
        </div>
      </section>

      {/* EDITORIAL STATEMENT + BENTO STATS (Cohesive Charcoal + Orange) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="mx-auto max-w-[780px] text-center">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
              • Built for creators
            </p>
            <h2 className="mt-4 font-display text-[clamp(30px,4.4vw,52px)] font-medium leading-[1.12] tracking-[-0.035em] text-white">
              A clipping studio built to cut{" "}
              <span className="mx-1 inline-flex h-10 w-10 -translate-y-1 items-center justify-center rounded-full bg-[#F26E24] text-[#111111] align-middle">
                <Scissors className="h-5 w-5" />
              </span>{" "}
              faster{" "}
              <span className="text-[#71717A]">
                and{" "}
                <span className="mx-1 inline-flex h-10 w-10 -translate-y-1 items-center justify-center rounded-full bg-[#262626] text-[#F26E24] align-middle">
                  <Zap className="h-5 w-5" />
                </span>{" "}
                post everywhere
              </span>
            </h2>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {/* Left Orange Card */}
            <div className="flex flex-col justify-between rounded-[22px] bg-[#F26E24] p-6 text-[#111111]">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold uppercase tracking-[0.04em]">
                  Brand kits
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-[#F26E24]">
                  <Type className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-16 rounded-[18px] bg-[#111111] p-5 text-white">
                <p className="font-mono text-[40px] font-semibold leading-none tracking-[-0.03em]">
                  11+
                </p>
                <p className="mt-2 text-[13px] leading-snug text-[#A1A1AA]">
                  Ready-made caption styles and vertical framing layouts built in.
                </p>
              </div>
            </div>

            {/* Middle Matte Dark Card */}
            <div className="flex flex-col justify-between rounded-[22px] bg-[#1C1C1C] p-6">
              <div>
                <p className="text-[12.5px] font-medium text-[#A1A1AA]">Clean output quality</p>
                <p className="mt-2 font-mono text-[40px] font-semibold leading-none tracking-[-0.03em] text-white">
                  100%
                </p>
              </div>
              <div className="mt-14">
                <div className="flex -space-x-2">
                  {["kai", "mira", "alex", "sara"].map((name) => (
                    <span key={name} className="overflow-hidden rounded-full ring-2 ring-[#1C1C1C]">
                      <Avatar
                        size={36}
                        name={name}
                        variant="beam"
                        colors={["#3B4A54", "#6B8F71", "#D4A373", "#8D99AE", "#E9D8A6"]}
                      />
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                  Watermark-free 1080p vertical MP4s with free re-renders after every trim, hook, or caption change.
                </p>
              </div>
            </div>

            {/* Right Stacked Warm Off-White + Charcoal Cards */}
            <div className="flex flex-col gap-4">
              <div className="flex-1 rounded-[22px] bg-[#F4F4F5] p-6 text-[#111111]">
                <p className="text-[12.5px] font-semibold text-[#52525B]">Virality Scoring</p>
                <p className="mt-2 font-mono text-[40px] font-semibold leading-none tracking-[-0.03em]">
                  0–100
                </p>
                <p className="mt-6 text-[13px] leading-snug text-[#52525B]">
                  Every candidate moment ships with its score and a written reason you can audit.
                </p>
              </div>
              <div className="flex items-center justify-between rounded-[18px] bg-[#181818] px-6 py-5">
                <span className="text-[13px] text-[#A1A1AA]">Platforms</span>
                <span className="font-mono text-[24px] font-semibold text-[#F26E24]">3+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK PASTE LINK BAR (zero harsh rectangular outline) */}
      <section className="py-6">
        <div className="mx-auto max-w-[780px] px-6">
          <form
            onSubmit={handleQuickClip}
            className="flex flex-col gap-2 rounded-[18px] bg-[#1A1A1A] p-2 transition-shadow focus-within:ring-1 focus-within:ring-[#F26E24]/50 sm:flex-row sm:items-center sm:rounded-full"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-2">
              <Link2 className="h-4 w-4 shrink-0 text-[#71717A]" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste a YouTube, Twitch, or Kick video link"
                className="min-w-0 flex-1 bg-transparent text-[14.5px] text-white outline-none focus:outline-none focus-visible:outline-none placeholder:text-[#71717A]"
              />
            </div>
            <button
              type="submit"
              className="btn-3d-primary inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-[13.5px] font-semibold"
            >
              <Scissors className="h-4 w-4" />
              Make clips
            </button>
          </form>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="max-w-[540px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#F26E24]">
              Capabilities
            </p>
            <h2 className="mt-2 font-display text-[clamp(28px,3.6vw,42px)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
              Everything from raw stream to scheduled post
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="rounded-[18px] bg-[#181818] p-6 transition-colors hover:bg-[#1F1F1F]">
                  <Icon className="h-5 w-5 text-[#A1A1AA]" />
                  <h3 className="mt-5 text-[16.5px] font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#8E8E93]">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#F26E24]">
                Pricing
              </p>
              <h2 className="mt-2 font-display text-[clamp(28px,3.4vw,42px)] font-medium tracking-[-0.03em] text-white">
                Self-host free, or scale on cloud
              </h2>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-[#1C1C1C] p-1">
              <button
                type="button"
                onClick={() => setYearly(false)}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium ${!yearly ? "bg-[#2E2E2E] text-white" : "text-[#A1A1AA]"}`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setYearly(true)}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium ${yearly ? "bg-[#F26E24] text-[#111111]" : "text-[#A1A1AA]"}`}
              >
                Yearly · -50%
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Free", price: "$0", note: "Self-hosted forever", items: ["11 caption styles", "No watermarks", "Offline scorer"] },
              { name: "Starter", price: yearly ? "$6" : "$9", note: "600 credits / mo", items: ["Up to 2 h video", "Free re-renders", "1-month rollover"] },
              { name: "Creator", price: yearly ? "$9.50" : "$19", note: "1,500 credits / mo", items: ["1 live stream 24/7", "Auto post queue", "3 brand kits"], featured: true },
              { name: "Pro", price: yearly ? "$19.50" : "$39", note: "4,000 credits / mo", items: ["3 live streams", "Campaign rules", "Unlimited brand kits"] },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col rounded-[20px] p-6 ${
                  plan.featured ? "bg-[#F26E24] text-[#111111]" : "bg-[#181818] text-white"
                }`}
              >
                <p className="text-[15px] font-semibold">{plan.name}</p>
                <p className="mt-3 font-mono text-[36px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                  {plan.price}
                  <span className={`font-sans text-[13px] font-normal ${plan.featured ? "text-[#111111]/70" : "text-[#8E8E93]"}`}>
                    /mo
                  </span>
                </p>
                <p className={`mt-1.5 text-[12.5px] ${plan.featured ? "text-[#111111]/75" : "text-[#8E8E93]"}`}>
                  {plan.note}
                </p>
                <ul className="mt-5 flex-1 space-y-2 text-[13px]">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className={`h-3.5 w-3.5 shrink-0 ${plan.featured ? "text-[#111111]" : "text-[#4ADE80]"}`} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className={`mt-6 inline-flex h-10 w-full items-center justify-center rounded-full text-[13px] font-semibold transition-colors ${
                    plan.featured
                      ? "bg-[#111111] text-white hover:bg-[#222222]"
                      : "bg-white/[0.08] text-white hover:bg-white/[0.14]"
                  }`}
                >
                  Choose {plan.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-[740px] px-6">
          <h2 className="text-center font-display text-[clamp(26px,3.2vw,38px)] font-medium tracking-[-0.03em] text-white">
            Questions &amp; answers
          </h2>
          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="pc-faq rounded-[16px] bg-[#181818] px-6 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-white">
                  <span>{item.q}</span>
                  <ChevronDown className="pc-faq-icon h-4 w-4 shrink-0 text-[#71717A] transition-transform" />
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-[#8E8E93]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bold Breaver-style Flame Wave Footer */}
      <MarketingFooter />
    </div>
  );
}
