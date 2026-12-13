import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ToastViewport } from "@/components/toast";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.FRONTEND_URL ||
  "http://localhost:3000"
).replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FireClip: Clip every moment with AI and precision",
    template: "%s | FireClip",
  },
  description:
    "Turn Twitch, Kick, and YouTube live streams and long videos into captioned vertical Shorts, Reels, and TikToks. Virality scores, 11 caption styles, brand kits, auto-posting, and campaigns.",
  applicationName: "FireClip",
  keywords: [
    "AI clip maker",
    "live stream clipper",
    "Twitch clip maker",
    "Kick clip maker",
    "YouTube Shorts generator",
    "animated captions",
    "vertical video editor",
  ],
  openGraph: {
    type: "website",
    siteName: "FireClip",
    url: siteUrl,
    title: "FireClip: Clip every moment with AI and precision",
    description:
      "Self-hosted live stream & video clipping with virality scores, 11 caption styles, brand kits, and 1080p MP4 exports.",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "FireClip: Clip every moment with AI and precision",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FireClip: Clip every moment with AI and precision",
    description:
      "Turn Twitch, Kick, and YouTube live streams and long videos into captioned vertical Shorts, Reels, and TikToks.",
    images: [`${siteUrl}/og-image.png`],
  },
  icons: {
    icon: [
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon-512.png?v=2", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/icon.svg?v=2",
    apple: "/apple-icon",
  },
};

export const viewport: Viewport = {
  themeColor: "#F26E24",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${dmSans.variable} ${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#111111] text-[#F4F4F5] antialiased">
        {children}
        <ToastViewport />
      </body>
    </html>
  );
}
