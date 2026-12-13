"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import {
  Bell,
  CalendarClock,
  Check,
  ChevronDown,
  Clapperboard,
  CreditCard,
  Download,
  Film,
  Flame,
  Home,
  LogOut,
  Megaphone,
  Menu,
  Palette,
  Radio,
  RadioTower,
  Scissors,
  Send,
  Settings,
  SlidersHorizontal,
  Upload,
  Users,
  Webhook,
  Wrench,
  X,
} from "lucide-react";
import Avatar from "boring-avatars";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/cn";
import { api } from "@/lib/api";
import { useSessionStore } from "@/lib/stores";
import { relativeTime } from "@/lib/format";
import type { NotificationItem, Session } from "@/lib/types";

const NAV = [
  {
    group: "",
    items: [
      { href: "/dashboard", label: "Home", icon: Home },
      { href: "/videos", label: "All videos", icon: Film },
      { href: "/campaigns", label: "Campaigns", icon: Megaphone },
      { href: "/clips", label: "Clip discovery", icon: Flame },
      { href: "/renders", label: "Studio & renders", icon: Clapperboard },
    ],
  },
  {
    group: "Streamers",
    items: [
      { href: "/streamers", label: "My streamers", icon: RadioTower },
      { href: "/live", label: "Live streams", icon: Radio, liveDot: true },
      { href: "/upload", label: "Add video", icon: Upload },
    ],
  },
  {
    group: "Brand & posting",
    items: [
      { href: "/brand-kits", label: "Brand kits", icon: Palette },
      { href: "/schedule", label: "Schedule", icon: CalendarClock },
      { href: "/publish", label: "Auto post", icon: Send },
      { href: "/exports", label: "Exports", icon: Download },
      { href: "/analytics", label: "Analytics", icon: Scissors },
    ],
  },
  {
    group: "Workspace",
    items: [
      { href: "/ai-settings", label: "AI settings", icon: SlidersHorizontal },
      { href: "/accounts", label: "Connect apps", icon: Users },
      { href: "/tools", label: "Free tools", icon: Wrench },
      { href: "/workspace", label: "Team", icon: Users },
      { href: "/billing", label: "Plan & credits", icon: CreditCard },
      { href: "/webhooks", label: "Webhooks", icon: Webhook },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const setSession = useSessionStore((state) => state.setSession);
  const clear = useSessionStore((state) => state.clear);

  React.useEffect(() => {
    let active = true;
    api
      .get<Session>("/api/auth/me")
      .then((session) => {
        if (!active) return;
        setSession(session);
        setReady(true);
      })
      .catch(() => {
        if (!active) return;
        clear();
        router.replace("/login");
      });
    return () => {
      active = false;
    };
  }, [router, setSession, clear]);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--frame)]">
        <div className="flex flex-col items-center gap-5">
          <Logo size={34} variant="light" />
          <span className="h-[3px] w-24 overflow-hidden rounded-full bg-white/10">
            <span className="block h-full w-1/2 animate-pulse rounded-full bg-[#FF8B33]" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[var(--frame)] text-paper transition-colors duration-200">
      {/* Mobile backdrop */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      {/* Clean Matte Charcoal Sidebar (#111111, zero gradient, zero dividers) */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col bg-[var(--frame)] px-3 pb-3.5 pt-4 text-[#F4F4F5] transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between gap-2 px-2 pb-4">
          <Link href="/dashboard" aria-label="FireClip dashboard">
            <Logo size={28} variant="light" />
          </Link>
          <button
            className="rounded-lg p-1.5 text-[#94A3B8] hover:bg-[#1E293B] hover:text-white lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-1 pb-3">
          <WorkspaceSwitcher />
        </div>

        <nav className="min-h-0 flex-1 overflow-y-auto pr-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {NAV.map((section, idx) => (
            <div key={section.group || idx} className="mb-3 last:mb-0">
              {section.group ? (
                <p className="px-3 pb-1.5 pt-4 text-[11.5px] font-medium text-[#71717A]">
                  {section.group}
                </p>
              ) : null}
              <div className="space-y-0.5">
                {section.items.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    Icon={item.icon}
                    liveDot={item.liveDot}
                  />
                ))}
              </div>
            </div>
          ))}
        </nav>

        <SidebarFoot />
      </aside>

      {/* Crisp Curved Workspace Panel inset inside Matte Frame */}
      <div className="flex min-w-0 flex-1 flex-col bg-[var(--frame)] lg:p-2 lg:pl-0">
        <div className="flex min-h-screen flex-1 flex-col overflow-x-clip border border-black/[0.04] bg-ink-950 transition-colors duration-200 dark:border-white/[0.06] lg:min-h-[calc(100vh-16px)] lg:rounded-[22px]">
          <header className="sticky top-0 z-30 flex min-h-[60px] flex-wrap items-center gap-3 bg-ink-950/92 px-4 backdrop-blur-md sm:px-7 lg:rounded-t-[22px]">
            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-ink-600 bg-ink-900 text-muted lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="mr-auto flex min-w-0 items-center">
              <HeaderBreadcrumb />
            </div>
            <Link
              href="/accounts"
              className="hidden items-center gap-2 rounded-full bg-ink-850 px-3.5 py-1.5 text-[12.5px] font-semibold text-paper transition-colors hover:bg-ink-800 sm:inline-flex"
            >
              <span className="flex items-center gap-1.5">
                <FaYoutube className="h-3.5 w-3.5 text-[#FF0000]" />
                <FaInstagram className="h-3.5 w-3.5 text-[#E4405F]" />
                <FaTiktok className="h-3 w-3 text-paper" />
              </span>
              Connect apps
            </Link>
            <NotificationBell />
            <UserMenu />
          </header>

          <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-7 sm:py-7">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

function NavLink({
  href,
  label,
  Icon,
  liveDot,
}: {
  href: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  liveDot?: boolean;
}) {
  const pathname = usePathname();
  const active =
    pathname === href || (href !== "/dashboard" && pathname.startsWith(href + "/"));
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex min-h-[36px] items-center gap-2.5 rounded-[10px] px-3 py-1.5 text-[13.5px] font-medium transition-all duration-150",
        active
          ? "btn-3d-primary font-semibold"
          : "text-[#A1A1AA] hover:bg-white/[0.06] hover:text-[#F4F4F5]",
      )}
    >
      <Icon
        className={cn(
          "h-[16px] w-[16px] shrink-0",
          active ? "text-[#1A0E06]" : "text-[#71717A] group-hover:text-[#F4F4F5]",
        )}
      />
      <span className="flex-1 truncate">{label}</span>
      {liveDot ? (
        <span
          className={cn(
            "h-2 w-2 shrink-0 rounded-full animate-live-dot",
            active ? "bg-[#1A120C]" : "bg-[#EF4444]",
          )}
        />
      ) : null}
    </Link>
  );
}

function WorkspaceSwitcher() {
  const workspaces = useSessionStore((state) => state.workspaces);
  const activeId = useSessionStore((state) => state.activeWorkspaceId);
  const setActive = useSessionStore((state) => state.setActiveWorkspace);
  const [open, setOpen] = React.useState(false);
  const current = workspaces.find((workspace) => workspace.id === activeId);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center gap-2.5 rounded-[12px] bg-white/[0.04] px-2.5 py-2 text-left transition-colors hover:bg-white/[0.07]"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-[8px]">
          <Avatar
            size={28}
            name={current?.name || "FireClip"}
            variant="marble"
            colors={["#3B4A54", "#6B8F71", "#D4A373", "#8D99AE", "#E9D8A6"]}
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[12.5px] font-semibold text-[#F1F5F9]">
            {current?.name || "Workspace"}
          </span>
          <span className="block truncate text-[11px] capitalize text-[#94A3B8]">
            {current ? current.role : "Owner"}
          </span>
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-[#94A3B8]" />
      </button>
      {open ? (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} aria-hidden />
          <div className="absolute left-0 right-0 top-full z-20 mt-1.5 overflow-hidden rounded-[12px] border border-white/[0.12] bg-[#1E293B] p-1">
            {workspaces.map((workspace) => (
              <button
                key={workspace.id}
                onClick={() => {
                  setActive(workspace.id);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left text-[12.5px] text-[#F1F5F9] transition-colors hover:bg-white/[0.08]"
              >
                <span className="truncate">{workspace.name}</span>
                {workspace.id === activeId ? <Check className="h-3.5 w-3.5 text-[#FF8B33]" /> : null}
              </button>
            ))}
            <Link
              href="/workspace"
              className="mt-1 block border-t border-white/[0.08] px-2.5 py-2 text-[11.5px] text-[#94A3B8] hover:text-white"
              onClick={() => setOpen(false)}
            >
              Manage workspaces
            </Link>
          </div>
        </>
      ) : null}
    </div>
  );
}

function SidebarFoot() {
  const workspace = useSessionStore((state) =>
    state.workspaces.find((w) => w.id === state.activeWorkspaceId),
  );

  return (
    <div className="mt-3 pt-1">
      <Link
        href="/billing"
        className="group block rounded-[12px] bg-white/[0.04] p-3.5 transition-colors hover:bg-white/[0.07]"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-medium capitalize text-[#F4F4F5]">
            {workspace?.plan || "Self-hosted"}
          </span>
          <span className="text-[11px] text-[#71717A] transition-colors group-hover:text-[#A1A1AA]">
            Manage
          </span>
        </div>
        <p className="mt-1 text-[11.5px] text-[#71717A]">
          Billing, usage &amp; limits
        </p>
      </Link>
    </div>
  );
}

function NotificationBell() {
  const [open, setOpen] = React.useState(false);
  const [items, setItems] = React.useState<NotificationItem[]>([]);

  const load = React.useCallback(async () => {
    try {
      const data = await api.get<NotificationItem[]>("/api/notifications?limit=12");
      setItems(data);
    } catch {
      /* notification errors should not break the shell */
    }
  }, []);

  React.useEffect(() => {
    void load();
    const timer = window.setInterval(load, 20000);
    return () => window.clearInterval(timer);
  }, [load]);

  const unread = items.filter((item) => !item.read_at).length;

  async function markAll() {
    try {
      await api.post("/api/notifications/read-all");
      setItems((current) =>
        current.map((item) => ({ ...item, read_at: item.read_at || new Date().toISOString() })),
      );
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((value) => !value)}
        aria-label="Notifications"
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink-850 text-muted transition-colors hover:bg-ink-800 hover:text-paper"
      >
        <Bell className="h-4 w-4" />
        {unread > 0 ? (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF8B33] px-1 text-[10px] font-bold text-[#1A120C]">
            {unread > 9 ? "9+" : unread}
          </span>
        ) : null}
      </button>
      {open ? (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} aria-hidden />
          <div className="absolute right-0 top-full z-20 mt-2 w-[320px] overflow-hidden rounded-[16px] border border-ink-600 bg-ink-900">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[13px] font-bold text-paper">Notifications</span>
              {unread > 0 ? (
                <button
                  onClick={markAll}
                  className="text-[11.5px] font-semibold text-flame-400 hover:text-flame-500"
                >
                  Mark all read
                </button>
              ) : null}
            </div>
            <div className="max-h-[320px] space-y-1 overflow-y-auto p-1.5">
              {items.length === 0 ? (
                <p className="px-4 py-8 text-center text-[12.5px] text-faint">All caught up.</p>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="px-4 py-3">
                    <p className="text-[12.5px] font-semibold text-paper">{item.title}</p>
                    {item.body ? <p className="mt-0.5 text-[12px] text-muted">{item.body}</p> : null}
                    <p className="mt-1 text-[11px] text-faint">{relativeTime(item.created_at)}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

function UserMenu() {
  const router = useRouter();
  const user = useSessionStore((state) => state.user);
  const clear = useSessionStore((state) => state.clear);
  const [open, setOpen] = React.useState(false);

  const initials = (user?.name || user?.email || "U")
    .split(/\s+|@/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  async function logout() {
    try {
      await api.post("/api/auth/logout");
    } catch {
      /* ignore */
    }
    clear();
    router.replace("/login");
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-ink-850 py-1 pl-1 pr-2.5 text-left transition-colors hover:bg-ink-800"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full">
          <Avatar
            size={28}
            name={user?.email || user?.name || "FireClip User"}
            variant="beam"
            colors={["#3B4A54", "#6B8F71", "#D4A373", "#8D99AE", "#E9D8A6"]}
          />
        </span>
        <span className="hidden max-w-[110px] truncate text-[12.5px] font-semibold text-paper sm:inline">
          {user?.name || user?.email?.split("@")[0] || "Account"}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-faint" />
      </button>
      {open ? (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} aria-hidden />
          <div className="absolute right-0 top-full z-20 mt-2 w-[220px] overflow-hidden rounded-[14px] bg-ink-850 p-1.5">
            <div className="px-3 py-2">
              <p className="truncate text-[13px] font-bold text-paper">{user?.name || "Account"}</p>
              <p className="truncate text-[11.5px] text-faint">{user?.email}</p>
            </div>
            <Link
              href="/settings"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-[8px] px-3 py-2 text-[12.5px] text-paper hover:bg-ink-800"
            >
              <Settings className="h-3.5 w-3.5 text-faint" />
              Settings
            </Link>
            <Link
              href="/brand-kits"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-[8px] px-3 py-2 text-[12.5px] text-paper hover:bg-ink-800"
            >
              <Palette className="h-3.5 w-3.5 text-faint" />
              Brand kits
            </Link>
            <button
              onClick={logout}
              className="flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-left text-[12.5px] text-rose hover:bg-rose/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}

const ROUTE_TITLES: Record<string, string> = {
  "/dashboard": "Home",
  "/videos": "All videos",
  "/upload": "Add video",
  "/import": "Add video",
  "/streamers": "Streamers",
  "/live": "Live streams",
  "/campaigns": "Campaigns",
  "/clips": "Clip discovery",
  "/renders": "Studio & renders",
  "/exports": "Exports",
  "/publish": "Auto post",
  "/schedule": "Schedule",
  "/accounts": "Connect apps",
  "/brand-kits": "Brand kits & styles",
  "/ai-settings": "AI settings",
  "/workspace": "Team & workspace",
  "/billing": "Plan & credits",
  "/webhooks": "Webhooks",
  "/settings": "Settings",
  "/analytics": "Analytics",
  "/docs": "API docs",
};

function HeaderBreadcrumb() {
  const pathname = usePathname();
  const title =
    ROUTE_TITLES[pathname] ||
    (pathname.startsWith("/editor/")
      ? "Clip editor"
      : pathname.startsWith("/videos/")
        ? "Video details"
        : pathname.startsWith("/campaigns/")
          ? "Campaign"
          : "FireClip");

  return (
    <span className="truncate text-[15px] font-semibold tracking-[-0.015em] text-paper">
      {title}
    </span>
  );
}
