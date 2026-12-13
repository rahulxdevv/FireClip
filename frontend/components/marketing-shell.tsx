"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { FaInstagram, FaTiktok, FaTwitch, FaYoutube } from "react-icons/fa6";
import { Logo } from "@/components/logo";

const PILL_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#features", label: "Features" },
  { href: "/tools", label: "Tools" },
  { href: "/pricing", label: "Pricing" },
];

export function MarketingHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#111111]/80 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-4 px-6">
        <Link href="/" className="shrink-0">
          <Logo size={28} variant="light" />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full bg-white/[0.06] p-1 md:flex">
          {PILL_LINKS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-5 py-1.5 text-[13px] font-medium transition-colors ${
                  active ? "bg-white/[0.12] text-white" : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/login"
            className="text-[13px] font-medium text-[#D4D4D8] transition-colors hover:text-white"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="btn-3d-primary inline-flex h-9 items-center justify-center rounded-full px-5 text-[13px] font-semibold"
          >
            Get started
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-white md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="bg-[#141414] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-1">
            {[
              ...PILL_LINKS,
              { href: "/guides", label: "Guides" },
              { href: "/compare", label: "Compare" },
              { href: "/faq", label: "FAQ" },
              { href: "/changelog", label: "Changelog" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-[10px] px-3 py-2.5 text-[14.5px] font-medium text-[#E4E4E7] hover:bg-white/[0.06]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 items-center justify-center rounded-full bg-white/[0.08] text-[14px] font-medium text-white"
            >
              Login
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="btn-3d-primary inline-flex h-10 items-center justify-center rounded-full text-[14px] font-semibold"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

/**
 * Bold flame-wave footer inspired by the Breaver reference, unified in FireClip's #F27D3B / #FF6B24 orange + #111111 charcoal.
 */
export function MarketingFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#111111] pt-6">
      {/* Bold Flame Wave Transition SVG */}
      <svg
        viewBox="0 0 1440 210"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-[130px] w-full sm:h-[180px]"
      >
        <path
          d="M0,165 C45,160 60,115 95,88 C118,125 142,140 165,112 C185,148 225,165 275,150 C310,138 330,102 365,68 C395,115 435,142 480,122 C520,104 545,62 585,38 C610,72 645,98 672,54 C702,12 738,6 758,48 C780,82 812,68 835,42 C865,78 898,118 945,134 C990,148 1020,108 1055,76 C1090,118 1135,148 1190,130 C1235,115 1265,86 1300,62 C1330,108 1365,144 1405,132 C1422,126 1432,120 1440,118 L1440,210 L0,210 Z"
          fill="#F26E24"
        />
        <path
          d="M525,210 C535,148 565,112 605,92 C622,126 645,140 668,94 C692,48 730,30 755,66 C782,104 820,86 842,58 C870,95 900,145 918,210 Z"
          fill="#111111"
        />
        <path
          d="M625,168 C650,152 670,152 688,166 M746,166 C764,152 784,152 806,168"
          fill="none"
          stroke="#F26E24"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M684,185 L748,185 L742,208 L690,208 Z"
          fill="#F26E24"
        />
      </svg>

      {/* Main Orange Band */}
      <div className="bg-[#F26E24] px-6 pb-4 pt-6 text-[#111111]">
        <div className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-3 md:items-start">
          {/* Left: Navigation */}
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#111111]">
              Navigation
            </h4>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-[14px] font-medium text-[#1A0E06]">
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li><Link href="/pricing" className="hover:underline">Pricing</Link></li>
              <li><Link href="/#features" className="hover:underline">Features</Link></li>
              <li><Link href="/compare" className="hover:underline">Compare</Link></li>
              <li><Link href="/tools" className="hover:underline">Free tools</Link></li>
              <li><Link href="/faq" className="hover:underline">FAQ</Link></li>
              <li><Link href="/guides" className="hover:underline">Guides</Link></li>
              <li><Link href="/changelog" className="hover:underline">Changelog</Link></li>
            </ul>
          </div>

          {/* Center: CTA */}
          <div className="md:text-center">
            <h4 className="text-[18px] font-bold text-[#111111]">Start clipping</h4>
            <p className="mt-1 text-[14px] text-[#2A1408]">
              Turn your next stream into vertical shorts.
            </p>
            <Link
              href="/dashboard"
              className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-[#111111] px-7 text-[14px] font-semibold text-[#F26E24] transition-colors hover:bg-[#1E1E1E]"
            >
              Open studio
            </Link>
          </div>

          {/* Right: Socials + Copyright */}
          <div className="flex flex-col gap-3 md:items-end">
            <div className="flex items-center gap-2.5">
              {[
                { href: "/upload?tab=url", label: "YouTube", Icon: FaYoutube },
                { href: "/upload?tab=url", label: "Twitch", Icon: FaTwitch },
                { href: "/accounts", label: "Instagram", Icon: FaInstagram },
                { href: "/accounts", label: "TikTok", Icon: FaTiktok },
              ].map(({ href, label, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-[#F26E24] transition-colors hover:bg-[#222222]"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
            <p className="text-[13px] font-semibold text-[#111111]">
              &copy; {new Date().getFullYear()} FireClip
            </p>
            <span className="inline-flex rounded-full border border-[#111111]/35 px-3 py-1 text-[11.5px] font-medium text-[#111111]">
              Self-hosted AI video clipping
            </span>
          </div>
        </div>

        {/* Giant Bottom Display Wordmark */}
        <div
          aria-hidden="true"
          className="mt-8 select-none overflow-hidden text-center font-display text-[clamp(64px,16.5vw,250px)] font-bold uppercase leading-[0.82] tracking-[-0.04em] text-[#111111]"
        >
          FIRECLIP
        </div>
      </div>
    </footer>
  );
}

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#111111] text-[#F4F4F5]">
      <MarketingHeader />
      <main className="pt-[74px]">{children}</main>
      <MarketingFooter />
    </div>
  );
}
