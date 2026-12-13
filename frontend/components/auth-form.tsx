"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { ArrowRight, Flame, MailCheck } from "lucide-react";
import { FaInstagram, FaTiktok, FaTwitch, FaYoutube } from "react-icons/fa6";
import { SiKick } from "react-icons/si";
import { Alert, Button, Field, Input } from "@/components/ui";
import { Logo } from "@/components/logo";
import { api, errorMessage } from "@/lib/api";
import { useSessionStore } from "@/lib/stores";
import type { Session } from "@/lib/types";

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-[#111111] p-3 text-[#F4F4F5] lg:grid-cols-[1.08fr_1fr] lg:gap-4 lg:p-4">
      {/* Left atmospheric panel matching homepage hero */}
      <aside className="relative hidden overflow-hidden rounded-[24px] bg-[#141210] p-10 lg:flex lg:flex-col lg:justify-between">
        <img
          src="/hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111111]/80 via-[#111111]/45 to-[#111111]/85"
        />

        <div className="relative z-10">
          <Link href="/" aria-label="FireClip home">
            <Logo size={30} variant="light" />
          </Link>
        </div>

        <div className="relative z-10 max-w-[440px]">
          <p className="inline-flex items-center gap-2 text-[12px] font-medium text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26E24]" />
            FireClip Studio
          </p>
          <h2 className="mt-4 font-display text-[40px] font-medium leading-[1.06] tracking-[-0.035em] text-white">
            Clip every moment with AI and precision
          </h2>
          <p className="mt-4 text-[14.5px] leading-relaxed text-white/75">
            Transcribe streams, score the moments worth cutting, apply 11 caption styles, and publish vertical shorts.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-2.5">
            {[
              { value: "11+", label: "Caption styles" },
              { value: "1080p", label: "No watermark" },
              { value: "0–100", label: "Score reason" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-[14px] bg-[#111111]/60 p-3.5 backdrop-blur-md"
              >
                <p className="font-mono text-[18px] font-semibold tabular-nums text-[#F26E24]">
                  {item.value}
                </p>
                <p className="mt-0.5 text-[11.5px] text-white/75">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-5 text-[12px] text-white/70">
          <span className="inline-flex items-center gap-1.5"><FaYoutube className="h-3.5 w-3.5 text-[#FF0000]" /> YouTube</span>
          <span className="inline-flex items-center gap-1.5"><FaTwitch className="h-3.5 w-3.5 text-[#9146FF]" /> Twitch</span>
          <span className="inline-flex items-center gap-1.5"><SiKick className="h-3.5 w-3.5 text-[#53FC18]" /> Kick</span>
          <span className="inline-flex items-center gap-1.5"><FaInstagram className="h-3.5 w-3.5 text-[#E4405F]" /> Reels</span>
          <span className="inline-flex items-center gap-1.5"><FaTiktok className="h-3 w-3 text-white" /> TikTok</span>
        </div>
      </aside>

      {/* Right clean matte auth form */}
      <main className="relative flex items-start justify-center px-5 pb-12 pt-8 lg:items-center lg:py-12">
        <Link
          href="/"
          className="absolute right-6 top-6 hidden rounded-full bg-white/[0.06] px-4 py-1.5 text-[12px] font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.1] hover:text-white lg:inline-flex"
        >
          Back to site
        </Link>
        <div className="relative w-full max-w-[400px]">
          <div className="mb-10 flex items-center justify-between lg:hidden">
            <Link href="/" aria-label="FireClip home">
              <Logo size={28} variant="light" />
            </Link>
            <Link
              href="/"
              className="rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-medium text-[#A1A1AA]"
            >
              Back
            </Link>
          </div>
          <div className="mb-8">
            <h1 className="font-display text-[30px] font-semibold leading-tight tracking-[-0.03em] text-white">
              {title}
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[#8E8E93]">{subtitle}</p>
          </div>
          {children}
          <div className="mt-7 text-center text-[13px] text-[#8E8E93]">{footer}</div>
        </div>
      </main>
    </div>
  );
}

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const setSession = useSessionStore((state) => state.setSession);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [verification, setVerification] = React.useState<{
    email: string;
    sent: boolean;
    link: string | null;
  } | null>(null);
  const [demoEnabled, setDemoEnabled] = React.useState(false);
  const [form, setForm] = React.useState({
    email: "",
    password: "",
    name: "",
    workspace_name: "",
  });

  React.useEffect(() => {
    let active = true;
    api
      .get<{ enabled: boolean; email: string; password: string; name: string }>("/api/auth/demo")
      .then((demo) => {
        if (!active || !demo?.enabled) return;
        setDemoEnabled(true);
        setForm((current) => ({
          ...current,
          email: current.email || demo.email,
          password: current.password || demo.password,
          name: current.name || demo.name,
          workspace_name: current.workspace_name || "FireClip Demo",
        }));
      })
      .catch(() => {
        /* ignore */
      });
    return () => {
      active = false;
    };
  }, []);

  function update(key: keyof typeof form) {
    return (event: React.ChangeEvent<HTMLInputElement>) =>
      setForm((current) => ({ ...current, [key]: event.target.value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const session =
        mode === "register"
          ? await api.post<Session & {
              verification_required?: boolean;
              verification_email_sent?: boolean;
              verification_link?: string | null;
            }>("/api/auth/register", {
              email: form.email,
              password: form.password,
              name: form.name,
              workspace_name: form.workspace_name,
            })
          : await api.post<Session>("/api/auth/login", {
              email: form.email,
              password: form.password,
            });
      const result = session as Session & {
        verification_required?: boolean;
        verification_email_sent?: boolean;
        verification_link?: string | null;
      };
      if (mode === "register" && result.verification_required) {
        setVerification({
          email: form.email,
          sent: Boolean(result.verification_email_sent),
          link: result.verification_link || null,
        });
        return;
      }
      setSession(session);
      router.replace("/dashboard");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  if (verification) {
    return (
      <div className="space-y-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-card)] bg-ink-800 text-paper">
          <MailCheck className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[15px] font-medium">Check your email</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
            {verification.sent
              ? "We sent a confirmation link to " + verification.email + ". Open it, then sign in."
              : "Email delivery is not configured on this instance. Use the development link below to confirm " + verification.email + "."}
          </p>
        </div>
        {verification.link ? (
          <a
            href={verification.link}
            className="block break-all rounded-[var(--radius-control)] border border-flame-500/30 bg-ink-850 px-3 py-2 font-mono text-[11px] text-flame-400 hover:text-flame-500"
          >
            {verification.link}
          </a>
        ) : null}
        <Link href="/login" className="block">
          <Button className="w-full" size="lg">
            Back to sign in <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {demoEnabled ? (
        <div className="flex items-center justify-between gap-3 rounded-[12px] bg-[#F26E24]/12 px-3.5 py-2.5 text-[12.5px] text-[#FF9A56]">
          <span>
            Demo mode is enabled. Credentials are pre-filled, so just click{" "}
            <strong className="font-semibold text-white">
              {mode === "register" ? "Create account" : "Sign in"}
            </strong>
            .
          </span>
        </div>
      ) : null}
      {mode === "register" ? (
        <Field label="Your name">
          <Input
            value={form.name}
            onChange={update("name")}
            placeholder="Alex Rivera"
            autoComplete="name"
            maxLength={120}
          />
        </Field>
      ) : null}
      <Field label="Email">
        <Input
          type="email"
          required
          value={form.email}
          onChange={update("email")}
          placeholder="you@studio.com"
          autoComplete="email"
        />
      </Field>
      <Field
        label="Password"
        hint={mode === "register" ? "At least 8 characters, mixing letters and numbers." : undefined}
      >
        <Input
          type="password"
          required
          minLength={8}
          value={form.password}
          onChange={update("password")}
          placeholder="Your password"
          autoComplete={mode === "register" ? "new-password" : "current-password"}
        />
      </Field>
      {mode === "login" ? (
        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-[11.5px] text-faint hover:text-flame-400">
            Forgot password?
          </Link>
        </div>
      ) : null}
      {mode === "register" ? (
        <Field label="Workspace name" hint="You can invite teammates later.">
          <Input
            value={form.workspace_name}
            onChange={update("workspace_name")}
            placeholder="Night Shift Studio"
            maxLength={120}
          />
        </Field>
      ) : null}

      {error ? <Alert>{error}</Alert> : null}

      <Button type="submit" className="w-full" size="lg" loading={submitting}>
        {mode === "register" ? "Create workspace" : "Sign in"}
        {!submitting ? <ArrowRight className="h-4 w-4" /> : null}
      </Button>

      <div className="flex items-center gap-3 pt-1 text-[11px] text-faint">
        <Flame className="h-3.5 w-3.5 text-flame-500" />
        Sessions are stored in secure HTTP-only cookies.
      </div>
    </form>
  );
}

export function AuthSwitch({ mode }: { mode: "login" | "register" }) {
  return mode === "login" ? (
    <>
      New to FireClip?{" "}
      <Link href="/register" className="font-medium text-flame-400 hover:text-flame-500">
        Create an account
      </Link>
    </>
  ) : (
    <>
      Already have a workspace?{" "}
      <Link href="/login" className="font-medium text-flame-400 hover:text-flame-500">
        Sign in
      </Link>
    </>
  );
}
