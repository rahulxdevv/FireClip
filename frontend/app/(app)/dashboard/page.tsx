"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import {
  ArrowRight,
  Download,
  Film,
  Link2,
  Megaphone,
  Palette,
  Radio,
  Scissors,
  UploadCloud,
} from "lucide-react";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { InlineProgress } from "@/components/shared";
import { Alert, Badge, Button, PageSkeleton, Panel, PanelHeader } from "@/components/ui";
import { JobStatusBadge } from "@/components/status";
import { useApi } from "@/lib/hooks";
import { useSessionStore } from "@/lib/stores";
import { formatDuration, relativeTime } from "@/lib/format";
import type { Dashboard } from "@/lib/types";

const CLIP_TONE: Record<string, "mint" | "rose" | "neutral"> = {
  approved: "mint",
  rejected: "rose",
  suggested: "neutral",
};

export default function DashboardPage() {
  const router = useRouter();
  const [url, setUrl] = React.useState("");
  const [defaultKitName, setDefaultKitName] = React.useState("Bounce");

  React.useEffect(() => {
    function syncKit() {
      try {
        const defId = localStorage.getItem("fireclip-default-brand-kit") || "bounce";
        const defName = localStorage.getItem("fireclip-default-brand-kit-name");
        if (defName) {
          setDefaultKitName(defName);
          return;
        }
        const pretty = defId
          .split("-")
          .map((p) => (p ? p[0].toUpperCase() + p.slice(1) : ""))
          .join(" ");
        setDefaultKitName(pretty || "Bounce");
      } catch {
        setDefaultKitName("Bounce");
      }
    }
    syncKit();
    window.addEventListener("storage", syncKit);
    window.addEventListener("fireclip-brand-kit-change", syncKit);
    return () => {
      window.removeEventListener("storage", syncKit);
      window.removeEventListener("fireclip-brand-kit-change", syncKit);
    };
  }, []);

  const { data, error, loading } = useApi<Dashboard>("/api/dashboard", { pollMs: 5000 });
  const workspace = useSessionStore((state) =>
    state.workspaces.find((item) => item.id === state.activeWorkspaceId),
  );

  function handleQuickImport(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) {
      router.push("/import");
      return;
    }
    try {
      sessionStorage.setItem("fireclip_pending_url", trimmed);
    } catch {
      /* ignore */
    }
    router.push(`/import?url=${encodeURIComponent(trimmed)}`);
  }

  if (loading && !data) return <PageSkeleton />;
  if (error && !data) return <Alert title="Could not load dashboard">{error}</Alert>;
  if (!data) return <PageSkeleton />;

  const { counts, usage } = data;
  const renderMinutes = usage.render_seconds / 60;
  const clipLimit = workspace?.monthly_clip_limit ?? 300;
  const renderLimit = workspace?.monthly_render_minutes ?? 300;

  return (
    <div className="space-y-6">
      {/* Header: context title, no greeting slop */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.025em] text-paper">
            Overview
          </h1>
          <p className="mt-1 text-[13.5px] font-normal text-muted">
            Paste a link, upload footage, or monitor live streams
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link href="/live">
            <Button variant="outline" size="sm">
              <Radio className="h-4 w-4 text-[#EF4444]" />
              Live streams
            </Button>
          </Link>
          <Link href="/upload">
            <Button size="sm">
              <UploadCloud className="h-4 w-4" />
              Upload video
            </Button>
          </Link>
        </div>
      </header>

      {/* Primary Action Hub: quick-clip bar */}
      <form
        onSubmit={handleQuickImport}
        className="rounded-[16px] bg-ink-900 p-4"
      >
        <div className="flex items-center gap-3 rounded-[10px] bg-ink-850 px-3 py-2 transition-colors focus-within:ring-2 focus-within:ring-[#F27D3B]/35">
          <Link2 className="h-4 w-4 shrink-0 text-faint" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste a YouTube, Twitch, or Kick link"
            className="min-w-0 flex-1 bg-transparent text-[14px] text-paper outline-none placeholder:text-faint"
          />
          <button
            type="submit"
            className="btn-3d-primary inline-flex h-9 shrink-0 items-center gap-2 rounded-[8px] px-4 text-[13px] font-semibold"
          >
            <Scissors className="h-3.5 w-3.5" />
            Make clips
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/upload"
              className="inline-flex h-7 items-center gap-1.5 rounded-[8px] bg-ink-850 px-2.5 font-medium text-muted transition-colors hover:bg-ink-800 hover:text-paper"
            >
              <UploadCloud className="h-3.5 w-3.5" />
              Upload file
            </Link>
            <Link
              href="/streamers"
              className="inline-flex h-7 items-center gap-1.5 rounded-[8px] bg-ink-850 px-2.5 font-medium text-muted transition-colors hover:bg-ink-800 hover:text-paper"
            >
              <Radio className="h-3.5 w-3.5" />
              Streamers
            </Link>
            <Link
              href="/brand-kits"
              className="inline-flex h-7 items-center gap-1.5 rounded-[8px] bg-[var(--brand-soft)] px-2.5 font-medium text-[var(--brand-deep)] transition-colors hover:opacity-90"
            >
              <Palette className="h-3.5 w-3.5" />
              {defaultKitName}
            </Link>
          </div>
          <span className="flex items-center gap-2 text-faint">
            <FaYoutube className="h-3.5 w-3.5" />
            <FaInstagram className="h-3.5 w-3.5" />
            <FaTiktok className="h-3 w-3" />
            <span className="ml-1">9:16 vertical · captions</span>
          </span>
        </div>
      </form>

      {/* Pure typographic stat cards (unslop: label, tabular figure, context) */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Metric label="Videos" value={counts.videos} meta="Imported sources" href="/videos" />
        <Metric label="Clips" value={counts.clips} meta="Discovered moments" href="/clips" accent />
        <Metric label="In queue" value={counts.processing} meta="Active jobs" href="/renders" />
        <Metric label="Published" value={counts.published} meta="Scheduled & live" href="/schedule" />
      </div>

      {/* Main Content Grid: wide list + narrow rail */}
      <div className="grid gap-4 xl:grid-cols-[1.65fr_1fr]">
        <div className="min-w-0 space-y-4">
          <Panel>
            <PanelHeader
              title="Top clips"
              action={
                <Link
                  href="/clips"
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-muted transition-colors hover:text-paper"
                >
                  View all
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
            {data.recent_clips.length === 0 ? (
              <div className="px-6 py-10 text-center">
                <p className="text-[13.5px] font-medium text-paper">No clips yet</p>
                <p className="mt-1 text-[12.5px] text-muted">
                  Add a video link above to score your first moments
                </p>
              </div>
            ) : (
              <div className="space-y-1 p-2">
                {data.recent_clips.map((clip) => (
                  <Link
                    key={clip.id}
                    href={"/clips?highlight=" + clip.id}
                    className="flex items-center gap-3.5 rounded-[10px] px-3 py-2.5 transition-colors hover:bg-ink-800"
                  >
                    <span className="w-10 shrink-0 text-right font-mono text-[13px] font-semibold tabular-nums text-flame-400">
                      {Math.round(clip.virality_score)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px] font-medium text-paper">
                        {clip.title}
                      </p>
                      <p className="truncate text-[12px] tabular-nums text-muted">
                        {formatDuration(clip.duration_ms / 1000)} · {relativeTime(clip.created_at)}
                      </p>
                    </div>
                    <Badge tone={CLIP_TONE[clip.status] || "neutral"}>
                      {clip.status}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </Panel>

          <Panel>
            <PanelHeader
              title="Recent videos"
              action={
                <Link
                  href="/videos"
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-muted transition-colors hover:text-paper"
                >
                  All videos
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
            {data.recent_videos.length === 0 ? (
              <p className="px-6 py-10 text-center text-[13px] text-faint">
                No source videos imported yet
              </p>
            ) : (
              <div className="space-y-1 p-2">
                {data.recent_videos.map((video) => (
                  <Link
                    key={video.id}
                    href={`/videos/${video.id}`}
                    className="flex items-center gap-3 rounded-[10px] px-3 py-2.5 transition-colors hover:bg-ink-800"
                  >
                    <Film className="h-4 w-4 shrink-0 text-faint" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px] font-medium text-paper">
                        {video.title}
                      </p>
                      <p className="text-[12px] tabular-nums text-muted">
                        {formatDuration(video.duration_seconds)} · {relativeTime(video.created_at)}
                      </p>
                    </div>
                    <JobStatusBadge status={video.status} />
                  </Link>
                ))}
              </div>
            )}
          </Panel>
        </div>

        {/* Right Rail */}
        <div className="space-y-4">
          <Panel className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[13.5px] font-semibold text-paper">Monthly usage</h2>
              <Link href="/billing" className="text-[12px] font-medium text-muted hover:text-paper">
                Manage
              </Link>
            </div>
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex justify-between text-[12px]">
                  <span className="text-muted">Clips discovered</span>
                  <span className="font-mono font-medium tabular-nums text-paper">
                    {counts.clips} / {clipLimit}
                  </span>
                </div>
                <InlineProgress
                  label="Clips discovered"
                  value={clipLimit > 0 ? Math.min(100, (counts.clips / clipLimit) * 100) : 0}
                />
              </div>
              <div>
                <div className="mb-1.5 flex justify-between text-[12px]">
                  <span className="text-muted">Render minutes</span>
                  <span className="font-mono font-medium tabular-nums text-paper">
                    {renderMinutes.toFixed(1)} / {renderLimit}
                  </span>
                </div>
                <InlineProgress
                  label="Render minutes"
                  value={renderLimit > 0 ? Math.min(100, (renderMinutes / renderLimit) * 100) : 0}
                />
              </div>
            </div>
          </Panel>

          <Panel className="p-5">
            <h2 className="mb-3 text-[13.5px] font-semibold text-paper">Shortcuts</h2>
            <div className="space-y-1">
              {[
                { href: "/live", label: "Watch live streams", icon: Radio },
                { href: "/brand-kits", label: "Caption styles & brand kits", icon: Palette },
                { href: "/campaigns", label: "Campaign rules", icon: Megaphone },
                { href: "/exports", label: "Download exports", icon: Download },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex h-9 items-center gap-2.5 rounded-[8px] px-2.5 text-[13px] font-medium text-muted transition-colors hover:bg-ink-800 hover:text-paper"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-faint" />
                    <span className="flex-1 truncate">{item.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-faint" />
                  </Link>
                );
              })}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  meta,
  href,
  accent,
}: {
  label: string;
  value: number;
  meta: string;
  href: string;
  accent?: boolean;
}) {
  return (
    <Link
      href={href}
      className="rounded-[14px] bg-ink-900 p-5 transition-colors hover:bg-ink-850"
    >
      <p className="text-[12.5px] font-medium text-muted">{label}</p>
      <p
        className={`mt-2 font-mono text-[28px] font-semibold leading-none tracking-[-0.03em] tabular-nums ${
          accent ? "text-flame-400" : "text-paper"
        }`}
      >
        {value}
      </p>
      <p className="mt-2 text-[11.5px] text-faint">{meta}</p>
    </Link>
  );
}
