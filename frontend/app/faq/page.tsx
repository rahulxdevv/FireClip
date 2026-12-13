import { ChevronDown } from "lucide-react";
import { MarketingShell } from "@/components/marketing-shell";

const GROUPS = [
  {
    title: "Getting started",
    items: [
      { q: "What do I need to run FireClip?", a: "Docker Compose is the easiest way. Locally you need Python 3.10–3.12, Node 20+, and FFmpeg/ffprobe on PATH." },
      { q: "Which video sources are supported?", a: "You can upload MP4 or MOV files, or paste public YouTube, Twitch or Kick video and live stream URLs." },
      { q: "Do I need an AI API key?", a: "No. FireClip includes an offline transcript scorer and Whisper ASR. Adding Gemini, OpenAI, Anthropic or Groq unlocks LLM-powered hooks and moment ranking." },
    ],
  },
  {
    title: "Clips, styles & editing",
    items: [
      { q: "How many caption styles are included?", a: "11 ready-made styles: Bounce, Hype, Clean, Box, Fill, One word, Minimal, Full screen, Podcast split, Stand-up and Cam on top." },
      { q: "Does it support Hinglish captions?", a: "Yes. Brand kits support English, caption translation, and Hinglish (Roman Urdu & Hindi)." },
      { q: "Are re-renders free?", a: "Yes. Changing trim points, hooks, titles, caption styles or layouts and re-rendering never costs extra credits." },
    ],
  },
  {
    title: "Live streams & posting",
    items: [
      { q: "Can it clip live streams while they are still running?", a: "Yes. Add a streamer to your workspace to monitor public broadcasts, trigger instant 30s/60s clips, and auto-detect loud reactions." },
      { q: "Where can I publish clips?", a: "Connect YouTube, Instagram or TikTok in Connect apps, then queue clips via Auto post & Scheduler with daily caps." },
    ],
  },
];

export default function FaqPage() {
  return (
    <MarketingShell>
      <section className="bg-white py-16 sm:py-20">
        <div className="pc-wrap max-w-[820px]">
          <div className="text-center">
            <span className="inline-flex rounded-full bg-[#FFF2E8] px-3.5 py-1 text-[12.5px] font-bold text-[#C2560A]">
              Help &amp; FAQ
            </span>
            <h1 className="mt-4 font-display text-[clamp(32px,4.4vw,52px)] font-extrabold tracking-[-0.04em] text-[#0F172A]">
              Frequently asked questions
            </h1>
          </div>

          <div className="mt-12 space-y-10">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="mb-4 text-[20px] font-extrabold text-[#0F172A]">{group.title}</h2>
                <div className="space-y-3">
                  {group.items.map((item) => (
                    <details
                      key={item.q}
                      className="pc-faq rounded-[18px] border border-[#CBD5E1] bg-[#F8FAFC] px-6 py-4"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-bold text-[#0F172A]">
                        <span>{item.q}</span>
                        <ChevronDown className="pc-faq-icon h-5 w-5 shrink-0 text-[#475569] transition-transform" />
                      </summary>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-[#475569]">{item.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
