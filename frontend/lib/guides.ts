export interface GuideArticle {
  slug: string;
  cat: "Streaming" | "Clipping campaigns" | "Podcasts" | "Shorts growth" | "Buying guide";
  title: string;
  desc: string;
  time: string;
  updated: string;
  sections: { heading: string; body: string[]; bullets?: string[] }[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: "how-to-clip-twitch-streams",
    cat: "Streaming",
    title: "How to clip Twitch streams automatically while live",
    desc: "Set up rolling buffers, loudness triggers and instant 30s captures for live broadcasts.",
    time: "8 min read",
    updated: "Dec 2026",
    sections: [
      {
        heading: "1. Add the streamer once",
        body: [
          "Open Streamers in the sidebar and paste the public Twitch channel URL. FireClip checks when the channel goes live and starts recording into a rolling buffer automatically.",
        ],
      },
      {
        heading: "2. Combine loudness, chat spikes & transcript hooks",
        body: [
          "Transcript-only clippers miss visual screams, clutches and sudden laughter. FireClip scores moments using audio peaks, pacing changes, and transcript hooks together — and shows a written reason for every score.",
        ],
        bullets: [
          "Use 'Clip last 30s' during live hype moments",
          "Apply your default Brand Kit (e.g. Bounce or Cam on top)",
          "Keep clips between 18 and 45 seconds for best Shorts retention",
        ],
      },
      {
        heading: "3. Post before the stream ends",
        body: [
          "The first clip posted during a trending moment captures the bulk of search and recommendation traffic. Approve top-scored clips in Clip discovery and push straight to YouTube Shorts, Reels or TikTok.",
        ],
      },
    ],
  },
  {
    slug: "how-to-clip-kick-streams",
    cat: "Streaming",
    title: "How to clip Kick streams into vertical TikToks",
    desc: "Turn fast-paced Kick reactions into 9:16 clips with cam-on-top framing.",
    time: "7 min read",
    updated: "Dec 2026",
    sections: [
      {
        heading: "Why Cam on top outperforms plain center crop",
        body: [
          "On gaming and reaction streams, a plain center crop cuts off the streamer's facecam. The Cam on top layout stacks the streamer's reaction cleanly in the top zone above full gameplay action below.",
        ],
      },
      {
        heading: "Recommended caption style",
        body: [
          "Pair Kick reaction clips with Bounce or Hype captions (large uppercase, 1–3 words per line, high-contrast active word pop). Keep titles under 55 characters and open with the payoff.",
        ],
      },
    ],
  },
  {
    slug: "choosing-a-clipping-campaign",
    cat: "Clipping campaigns",
    title: "How to choose a profitable clipping campaign",
    desc: "Compare RPM rates, budget progress, watermark rules and posting cadences.",
    time: "9 min read",
    updated: "Dec 2026",
    sections: [
      {
        heading: "Check remaining budget & payout rate first",
        body: [
          "Before dedicating editing hours to a campaign, check the remaining pool, payout per 1,000 views (RPM), supported platforms, and minimum view thresholds.",
        ],
        bullets: [
          "Verify whether #ad or brand mentions are required",
          "Confirm logo/watermark placement rules",
          "Look for campaigns with consistent multi-platform reach",
        ],
      },
      {
        heading: "Automate compliance with Campaigns",
        body: [
          "Inside FireClip Campaigns, attach rules to a streamer workspace once so every rendered clip automatically carries the right hashtags, mentions and branding.",
        ],
      },
    ],
  },
  {
    slug: "podcast-to-shorts",
    cat: "Podcasts",
    title: "Turn one podcast episode into 15 daily Shorts",
    desc: "Use Podcast split layout and hook scoring to extract self-contained stories.",
    time: "8 min read",
    updated: "Dec 2026",
    sections: [
      {
        heading: "Frame both speakers cleanly",
        body: [
          "Podcast split places the host and guest stacked vertically in 9:16 with a crisp divider bar so viewers never miss a reaction shot during back-and-forth banter.",
        ],
      },
      {
        heading: "Pick self-contained moments",
        body: [
          "Filter candidates in Clip discovery by Virality Score and read the explanation. Great podcast shorts open with a bold claim or question and resolve within 30–55 seconds.",
        ],
      },
    ],
  },
  {
    slug: "animated-captions-for-shorts",
    cat: "Shorts growth",
    title: "Animated captions that actually boost retention",
    desc: "Why Bounce, Hype and One-word captions hold viewers past the first 3 seconds.",
    time: "6 min read",
    updated: "Dec 2026",
    sections: [
      {
        heading: "Match caption style to content energy",
        body: [
          "High-energy gaming & reaction streams thrive on Bounce, Hype or One word. Interviews, storytelling and founder podcasts read cleaner with Clean, Minimal or Box.",
        ],
        bullets: [
          "Bounce — yellow active word pop for fast clips",
          "Clean — lowercase editorial with orange underline",
          "Fill — emerald highlight for business/money hooks",
          "One word — giant centered word for maximum scroll-stop",
        ],
      },
    ],
  },
  {
    slug: "best-ai-clip-maker-for-streamers",
    cat: "Buying guide",
    title: "Self-hosted vs cloud AI clip makers compared",
    desc: "Break down monthly costs, live recording uptime, privacy and custom AI keys.",
    time: "10 min read",
    updated: "Dec 2026",
    sections: [
      {
        heading: "When self-hosting wins",
        body: [
          "Self-hosting FireClip gives you full ownership of footage, zero watermarks, free re-renders, and the freedom to bring your own OpenAI, Anthropic, Gemini, Groq or local Ollama key — or run completely offline.",
        ],
      },
      {
        heading: "When managed cloud makes sense",
        body: [
          "If you do not want to keep a computer running 24/7 for live stream recording or configure OAuth developer apps, a managed cloud stack handles uptime and compute for a flat monthly fee.",
        ],
      },
    ],
  },
];
