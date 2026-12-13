"use client";

import { useState } from "react";
import { Calculator, Clock, Hash, Sparkles, Type, DollarSign } from "lucide-react";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { MarketingShell } from "@/components/marketing-shell";

const TOOL_TABS = [
  { id: "earnings", label: "Earnings calculator", icon: DollarSign },
  { id: "credits", label: "Credits calculator", icon: Calculator },
  { id: "hashtags", label: "Hashtag generator", icon: Hash },
  { id: "hooks", label: "Hook generator", icon: Sparkles },
  { id: "besttime", label: "Best time to post", icon: Clock },
  { id: "title", label: "Title checker", icon: Type },
];

export default function ToolsPage() {
  const [tab, setTab] = useState("earnings");

  // Earnings
  const [views, setViews] = useState(250000);
  const [rpm, setRpm] = useState(1.5);

  // Credits
  const [videoMins, setVideoMins] = useState(120);
  const [clipCount, setClipCount] = useState(8);
  const [clipSecs, setClipSecs] = useState(30);
  const creditsNeeded = videoMins + Math.ceil((clipCount * clipSecs) / 60) * 2;

  // Hashtags
  const [topic, setTopic] = useState("gaming");
  const hashtags = [
    `#${topic.toLowerCase().replace(/\s+/g, "") || "clips"}`,
    "#shorts",
    "#reels",
    "#tiktok",
    "#viral",
    "#streamer",
    "#clips",
    "#funny",
    "#fyp",
    "#highlight",
  ];

  // Hooks
  const [hookSubject, setHookSubject] = useState("he lost a $10k bet live");
  const hooks = [
    `Wait until you see what happens when ${hookSubject}...`,
    `Nobody in chat expected this: ${hookSubject}`,
    `This is the exact second ${hookSubject}`,
    `Watch the facecam when ${hookSubject}`,
  ];

  // Title checker
  const [titleText, setTitleText] = useState("He clutched a 1v4 with 1 HP left!");
  const titleScore = Math.min(
    100,
    Math.max(
      20,
      (titleText.length >= 20 && titleText.length <= 65 ? 45 : 20) +
        (/\d/.test(titleText) ? 20 : 0) +
        (/[!?]/.test(titleText) ? 15 : 0) +
        (titleText.split(/\s+/).length >= 4 ? 20 : 5),
    ),
  );

  return (
    <MarketingShell>
      <section className="bg-white py-16 sm:py-20">
        <div className="pc-wrap">
          <div className="mx-auto max-w-[680px] text-center">
            <span className="inline-flex rounded-full bg-[#FFF2E8] px-3.5 py-1 text-[12.5px] font-bold text-[#C2560A]">
              Free creator tools · No sign-in
            </span>
            <h1 className="mt-4 font-display text-[clamp(32px,4.4vw,52px)] font-extrabold tracking-[-0.04em] text-[#0F172A]">
              6 quick utilities for clippers
            </h1>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {TOOL_TABS.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-bold transition-colors ${
                    tab === t.id
                      ? "bg-[#FF8B33] text-[#1A120C]"
                      : "border border-[#CBD5E1] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="mx-auto mt-8 max-w-[680px] rounded-[24px] border border-[#CBD5E1] bg-[#F8FAFC] p-7 sm:p-9">
            {tab === "earnings" && (
              <div className="space-y-5">
                <h2 className="text-[22px] font-extrabold text-[#0F172A]">Clipping earnings calculator</h2>
                <div>
                  <label className="text-[13px] font-bold text-[#475569]">Total views: {views.toLocaleString()}</label>
                  <input type="range" min={10000} max={5000000} step={10000} value={views} onChange={(e) => setViews(Number(e.target.value))} className="mt-2 w-full" />
                </div>
                <div>
                  <label className="text-[13px] font-bold text-[#475569]">Payout per 1K views (RPM): ${rpm.toFixed(2)}</label>
                  <input type="range" min={0.25} max={5} step={0.25} value={rpm} onChange={(e) => setRpm(Number(e.target.value))} className="mt-2 w-full" />
                </div>
                <div className="rounded-[18px] bg-[#0F172A] p-6 text-center text-white">
                  <p className="text-[13px] text-[#94A3B8]">Estimated payout</p>
                  <p className="mt-1 font-display text-[44px] font-extrabold text-[#FF8B33]">
                    ${((views / 1000) * rpm).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </p>
                </div>
              </div>
            )}

            {tab === "credits" && (
              <div className="space-y-5">
                <h2 className="text-[22px] font-extrabold text-[#0F172A]">Credits calculator</h2>
                <p className="text-[13.5px] text-[#475569]">1 credit/min of video + 2 credits/min of clip output.</p>
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="text-[12.5px] font-bold text-[#475569]">
                    Video length (min)
                    <input type="number" min={1} value={videoMins} onChange={(e) => setVideoMins(Number(e.target.value))} className="input-base mt-1.5" />
                  </label>
                  <label className="text-[12.5px] font-bold text-[#475569]">
                    Clips made
                    <input type="number" min={1} value={clipCount} onChange={(e) => setClipCount(Number(e.target.value))} className="input-base mt-1.5" />
                  </label>
                  <label className="text-[12.5px] font-bold text-[#475569]">
                    Avg clip (sec)
                    <input type="number" min={5} value={clipSecs} onChange={(e) => setClipSecs(Number(e.target.value))} className="input-base mt-1.5" />
                  </label>
                </div>
                <div className="rounded-[18px] bg-[#0F172A] p-6 text-center text-white">
                  <p className="text-[13px] text-[#94A3B8]">Estimated credits needed</p>
                  <p className="mt-1 font-display text-[44px] font-extrabold text-[#FF8B33]">{creditsNeeded} credits</p>
                </div>
              </div>
            )}

            {tab === "hashtags" && (
              <div className="space-y-5">
                <h2 className="text-[22px] font-extrabold text-[#0F172A]">Hashtag generator</h2>
                <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Enter topic (e.g. valorant, podcast)" className="input-base h-11" />
                <div className="flex flex-wrap gap-2">
                  {hashtags.map((h) => (
                    <span key={h} className="rounded-full bg-[#FFF2E8] px-3.5 py-1.5 text-[13.5px] font-bold text-[#C2560A]">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {tab === "hooks" && (
              <div className="space-y-5">
                <h2 className="text-[22px] font-extrabold text-[#0F172A]">Viral hook generator</h2>
                <input value={hookSubject} onChange={(e) => setHookSubject(e.target.value)} placeholder="What happened in the clip?" className="input-base h-11" />
                <div className="space-y-2.5">
                  {hooks.map((h) => (
                    <div key={h} className="rounded-[14px] border border-[#CBD5E1] bg-white px-4 py-3 text-[14.5px] font-semibold text-[#0F172A]">
                      {h}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "besttime" && (
              <div className="space-y-4">
                <h2 className="text-[22px] font-extrabold text-[#0F172A]">Best time to post</h2>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    { platform: "YouTube Shorts", times: "12 pm · 4 pm · 8 pm", color: "#FF0000", Icon: FaYoutube },
                    { platform: "Instagram Reels", times: "11 am · 3 pm · 7 pm", color: "#E4405F", Icon: FaInstagram },
                    { platform: "TikTok", times: "9 am · 1 pm · 8 pm", color: "#0F172A", Icon: FaTiktok },
                  ].map(({ platform, times, color, Icon }) => (
                    <div key={platform} className="rounded-[16px] border border-[#CBD5E1] bg-white p-4">
                      <Icon className="h-5 w-5" style={{ color }} />
                      <h3 className="mt-2.5 text-[15px] font-extrabold text-[#0F172A]">{platform}</h3>
                      <p className="mt-1 text-[13px] font-semibold text-[#C2560A]">{times}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "title" && (
              <div className="space-y-5">
                <h2 className="text-[22px] font-extrabold text-[#0F172A]">Title &amp; caption checker</h2>
                <input value={titleText} onChange={(e) => setTitleText(e.target.value)} className="input-base h-11" />
                <div className="rounded-[18px] bg-[#0F172A] p-6 text-center text-white">
                  <p className="text-[13px] text-[#94A3B8]">Hook strength score ({titleText.length} chars)</p>
                  <p className="mt-1 font-display text-[44px] font-extrabold text-[#FF8B33]">{titleScore} / 100</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
