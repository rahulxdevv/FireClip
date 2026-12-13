"use client";

import * as React from "react";
import { Check, Copy, Languages, Plus, Type } from "lucide-react";
import { Button, Dialog, Input } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useToastStore } from "@/lib/stores";

interface BrandKit {
  id: string;
  name: string;
  desc: string;
  layout: "Full screen" | "Podcast split" | "Stand-up" | "Cam on top";
  image: string;
  accent: string;
  highlightColor: string;
  sampleTop: string;
  sampleWord: string;
  sampleEnd: string;
  wordStyle: string;
  builtIn?: boolean;
}

const PEAKCUT_STYLES: BrandKit[] = [
  {
    id: "bounce",
    name: "Bounce",
    desc: "Active word pops yellow with gentle bounce",
    layout: "Full screen",
    image: "/brand-kits/gaming.jpg",
    accent: "#FFD23F",
    highlightColor: "#FFD23F",
    sampleTop: "HE JUST",
    sampleWord: "CLUTCHED",
    sampleEnd: "THAT",
    wordStyle: "font-bold uppercase text-[#FFD23F]",
    builtIn: true,
  },
  {
    id: "hype",
    name: "Hype",
    desc: "High-energy red tilt highlight on active words",
    layout: "Full screen",
    image: "/brand-kits/stage.jpg",
    accent: "#FF4259",
    highlightColor: "#FF4259",
    sampleTop: "NO WAY",
    sampleWord: "BRO",
    sampleEnd: "WATCH",
    wordStyle: "inline-block -rotate-2 rounded bg-[#FF4259] px-1.5 py-0.5 font-bold uppercase text-white",
    builtIn: true,
  },
  {
    id: "clean",
    name: "Clean",
    desc: "Lowercase editorial captions with orange underline",
    layout: "Full screen",
    image: "/brand-kits/creator.jpg",
    accent: "#F27D3B",
    highlightColor: "#F27D3B",
    sampleTop: "the real",
    sampleWord: "secret",
    sampleEnd: "is pacing",
    wordStyle: "border-b-2 border-[#F27D3B] pb-0.5 font-semibold lowercase text-white",
    builtIn: true,
  },
  {
    id: "box",
    name: "Box",
    desc: "Solid orange pill highlight behind the active word",
    layout: "Full screen",
    image: "/brand-kits/podcast.jpg",
    accent: "#F27D3B",
    highlightColor: "#1A0E06",
    sampleTop: "WAIT FOR",
    sampleWord: "THE DROP",
    sampleEnd: "",
    wordStyle: "rounded bg-[#F27D3B] px-1.5 py-0.5 font-bold uppercase text-[#1A0E06]",
    builtIn: true,
  },
  {
    id: "fill",
    name: "Fill",
    desc: "Emerald word fill for business and story clips",
    layout: "Full screen",
    image: "/brand-kits/creator.jpg",
    accent: "#2DD487",
    highlightColor: "#2DD487",
    sampleTop: "MADE",
    sampleWord: "$10,000",
    sampleEnd: "IN 1 DAY",
    wordStyle: "font-bold uppercase text-[#2DD487]",
    builtIn: true,
  },
  {
    id: "one-word",
    name: "One word",
    desc: "Single bold centered word for fast pacing",
    layout: "Full screen",
    image: "/brand-kits/gaming.jpg",
    accent: "#FFE14D",
    highlightColor: "#FFE14D",
    sampleTop: "",
    sampleWord: "CLUTCH",
    sampleEnd: "",
    wordStyle: "text-[22px] font-bold uppercase tracking-tight text-[#FFE14D]",
    builtIn: true,
  },
  {
    id: "minimal",
    name: "Minimal",
    desc: "Quiet compact subtitle in the lower safe zone",
    layout: "Full screen",
    image: "/brand-kits/podcast.jpg",
    accent: "#E4E4E7",
    highlightColor: "#FFFFFF",
    sampleTop: "quietly",
    sampleWord: "explaining",
    sampleEnd: "it",
    wordStyle: "rounded bg-black/60 px-1.5 py-0.5 text-[12px] font-medium text-white",
    builtIn: true,
  },
  {
    id: "full-screen",
    name: "Full screen",
    desc: "Edge-to-edge 9:16 crop with crisp orange highlight",
    layout: "Full screen",
    image: "/brand-kits/stage.jpg",
    accent: "#F27D3B",
    highlightColor: "#F27D3B",
    sampleTop: "FULL",
    sampleWord: "VERTICAL",
    sampleEnd: "FRAME",
    wordStyle: "font-bold uppercase text-[#F27D3B]",
    builtIn: true,
  },
  {
    id: "podcast-split",
    name: "Podcast split",
    desc: "Two speakers stacked 50/50 with center divider",
    layout: "Podcast split",
    image: "/brand-kits/podcast.jpg",
    accent: "#F27D3B",
    highlightColor: "#F27D3B",
    sampleTop: "HOST &",
    sampleWord: "GUEST",
    sampleEnd: "SPLIT",
    wordStyle: "rounded bg-white px-1.5 py-0.5 font-bold uppercase text-[#111111]",
    builtIn: true,
  },
  {
    id: "stand-up",
    name: "Stand-up",
    desc: "Centered single-speaker tracking for talks & comedy",
    layout: "Stand-up",
    image: "/brand-kits/stage.jpg",
    accent: "#FFD9BC",
    highlightColor: "#FFD9BC",
    sampleTop: "FOLLOW",
    sampleWord: "SPEAKER",
    sampleEnd: "",
    wordStyle: "font-semibold uppercase text-[#FFD9BC]",
    builtIn: true,
  },
  {
    id: "cam-on-top",
    name: "Cam on top",
    desc: "Facecam stacked above gameplay for gaming streams",
    layout: "Cam on top",
    image: "/brand-kits/gaming.jpg",
    accent: "#FFD23F",
    highlightColor: "#FFD23F",
    sampleTop: "CAM +",
    sampleWord: "GAMEPLAY",
    sampleEnd: "",
    wordStyle: "rounded bg-[#FFD23F] px-1.5 py-0.5 font-bold uppercase text-[#111111]",
    builtIn: true,
  },
];

const STORAGE_KEY = "fireclip-brand-kits-v1";
const DEFAULT_KEY = "fireclip-default-brand-kit";

export default function BrandKitsPage() {
  const pushToast = useToastStore((s) => s.push);
  const [customKits, setCustomKits] = React.useState<BrandKit[]>([]);
  const [defaultId, setDefaultId] = React.useState<string>("bounce");
  const [modalOpen, setModalOpen] = React.useState(false);
  const [newName, setNewName] = React.useState("");
  const [newAccent, setNewAccent] = React.useState("#F27D3B");
  const [newLayout, setNewLayout] = React.useState<BrandKit["layout"]>("Full screen");

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setCustomKits(JSON.parse(saved));
      const def = localStorage.getItem(DEFAULT_KEY);
      if (def) setDefaultId(def);
    } catch {
      /* ignore */
    }
  }, []);

  function saveCustom(next: BrandKit[]) {
    setCustomKits(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  function makeDefault(id: string, name: string) {
    setDefaultId(id);
    try {
      localStorage.setItem(DEFAULT_KEY, id);
      localStorage.setItem("fireclip-default-brand-kit-name", name);
      window.dispatchEvent(new Event("fireclip-brand-kit-change"));
    } catch {
      /* ignore */
    }
    pushToast({ variant: "success", title: `${name} is now your default brand kit` });
  }

  function duplicateKit(kit: BrandKit) {
    const copy: BrandKit = {
      ...kit,
      id: `${kit.id}-${Date.now()}`,
      name: `${kit.name} copy`,
      builtIn: false,
    };
    saveCustom([copy, ...customKits]);
    pushToast({ variant: "success", title: `Duplicated "${kit.name}"` });
  }

  function createKit(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    const kit: BrandKit = {
      id: `custom-${Date.now()}`,
      name: newName.trim(),
      desc: `Custom ${newLayout.toLowerCase()} kit`,
      layout: newLayout,
      image: "/brand-kits/creator.jpg",
      accent: newAccent,
      highlightColor: newAccent,
      sampleTop: "YOUR",
      sampleWord: "BRAND",
      sampleEnd: "STYLE",
      wordStyle: "font-bold uppercase",
      builtIn: false,
    };
    saveCustom([kit, ...customKits]);
    setNewName("");
    setModalOpen(false);
    pushToast({ variant: "success", title: `Created "${kit.name}"` });
  }

  const allKits = [...customKits, ...PEAKCUT_STYLES];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.025em] text-paper">
            Brand kits
          </h1>
          <p className="mt-1 text-[13.5px] text-muted">
            Choose a default caption style and vertical framing layout
          </p>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          New brand kit
        </Button>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-ink-900 px-4 py-3 text-[12.5px] text-muted">
        <span className="inline-flex items-center gap-2">
          <Languages className="h-4 w-4 text-faint" />
          Supports English, translation, and{" "}
          <span className="font-medium text-paper">Hinglish (Roman Urdu &amp; Hindi)</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-faint">
          <Type className="h-3.5 w-3.5" />
          Word-by-word sync
        </span>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {allKits.map((kit) => {
          const isDefault = defaultId === kit.id;
          return (
            <div
              key={kit.id}
              className={cn(
                "flex flex-col overflow-hidden rounded-[16px] bg-ink-900 transition-colors",
                isDefault ? "ring-1 ring-[#F27D3B]/65" : "hover:bg-ink-850",
              )}
            >
              {/* Clean text-free 9:12 photograph preview frame */}
              <div className="relative aspect-[9/12] w-full overflow-hidden bg-[#111111]">
                {kit.layout === "Podcast split" ? (
                  <div className="grid h-full w-full grid-rows-2">
                    <div className="relative overflow-hidden">
                      <img src="/brand-kits/podcast.jpg" alt="" className="h-full w-full object-cover object-top" />
                      <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white">
                        Speaker A
                      </span>
                    </div>
                    <div className="relative overflow-hidden border-t-[3px] border-[#F27D3B]">
                      <img src="/brand-kits/creator.jpg" alt="" className="h-full w-full object-cover object-top" />
                      <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white">
                        Speaker B
                      </span>
                    </div>
                  </div>
                ) : kit.layout === "Cam on top" ? (
                  <div className="grid h-full w-full grid-rows-[38%_62%]">
                    <div className="relative overflow-hidden">
                      <img src="/brand-kits/gaming.jpg" alt="" className="h-full w-full object-cover object-top" />
                      <span className="absolute bottom-1.5 left-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white">
                        Facecam
                      </span>
                    </div>
                    <div className="relative overflow-hidden border-t-2 border-white/25">
                      <img src="/brand-kits/stage.jpg" alt="" className="h-full w-full object-cover object-center" />
                    </div>
                  </div>
                ) : (
                  <img
                    src={kit.image}
                    alt={`${kit.name} caption style preview`}
                    className="h-full w-full object-cover object-top"
                  />
                )}

                {/* Subtle bottom scrim so single clean caption line reads clearly */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-black/30" />

                {/* Top row: layout pill + default pill */}
                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-black/55 px-2.5 py-0.5 text-[10.5px] font-medium text-white/95 backdrop-blur-sm">
                    {kit.layout}
                  </span>
                  {isDefault ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F27D3B] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1A0E06]">
                      <Check className="h-3 w-3" />
                      Default
                    </span>
                  ) : null}
                </div>

                {/* Single clean live caption overlay pinned to shared baseline */}
                <div className="absolute inset-x-3 bottom-4 text-center">
                  <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[13.5px] leading-tight">
                    {kit.sampleTop ? (
                      <span className="font-semibold uppercase text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                        {kit.sampleTop}
                      </span>
                    ) : null}
                    <span
                      className={cn(kit.wordStyle, "drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]")}
                      style={!kit.builtIn ? { color: kit.highlightColor } : undefined}
                    >
                      {kit.sampleWord}
                    </span>
                    {kit.sampleEnd ? (
                      <span className="font-semibold uppercase text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                        {kit.sampleEnd}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Clean Card Footer */}
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: kit.accent }}
                  />
                  <h3 className="truncate text-[14px] font-semibold text-paper">{kit.name}</h3>
                </div>
                <p className="mt-1 flex-1 text-[12px] leading-relaxed text-muted">{kit.desc}</p>
                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => makeDefault(kit.id, kit.name)}
                    disabled={isDefault}
                    className={cn(
                      "h-8 flex-1 rounded-[8px] px-3 text-[12px] font-semibold transition-colors",
                      isDefault
                        ? "bg-[var(--brand-soft)] text-[var(--brand-deep)]"
                        : "btn-3d-neutral",
                    )}
                  >
                    {isDefault ? "Default kit" : "Make default"}
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicateKit(kit)}
                    title="Duplicate kit"
                    className="btn-3d-neutral inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-muted hover:text-paper"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <Dialog open={modalOpen} onOpenChange={setModalOpen} title="Create brand kit">
        <form onSubmit={createKit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-[12.5px] font-medium text-muted">Kit name</label>
            <Input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Late Night Gaming"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-muted">Accent color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={newAccent}
                  onChange={(e) => setNewAccent(e.target.value)}
                  className="h-10 w-12 rounded-[8px] bg-ink-850 p-1"
                />
                <Input value={newAccent} onChange={(e) => setNewAccent(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-muted">Default layout</label>
              <select
                value={newLayout}
                onChange={(e) => setNewLayout(e.target.value as BrandKit["layout"])}
                className="input-base h-10"
              >
                <option value="Full screen">Full screen</option>
                <option value="Podcast split">Podcast split</option>
                <option value="Stand-up">Stand-up</option>
                <option value="Cam on top">Cam on top</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create kit</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
