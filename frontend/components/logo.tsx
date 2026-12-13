import { cn } from "@/lib/cn";

/**
 * Geometric FireClip play-cut blade mark in #FF8A3D → #E05A14 orange squircle.
 */
export function LogoMark({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="FireClip"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id="fc-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF8A3D" />
          <stop offset="100%" stopColor="#E05A14" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#fc-logo-grad)" />
      <path
        d="M23 17.5C23 15.6 25.1 14.4 26.8 15.4L47.5 29.9C49 30.9 49 33.1 47.5 34.1L26.8 48.6C25.1 49.6 23 48.4 23 46.5V17.5Z"
        fill="#111111"
      />
      <path
        d="M15 22L23 28.5M15 42L23 35.5"
        stroke="#111111"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  size = 28,
  variant = "auto",
}: {
  className?: string;
  size?: number;
  variant?: "auto" | "light" | "dark";
}) {
  const textClass =
    variant === "light"
      ? "text-[#F4F4F5]"
      : variant === "dark"
        ? "text-[#111111]"
        : "text-paper";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark size={size} />
      <span className={cn("font-display text-[19px] font-semibold tracking-[-0.035em]", textClass)}>
        Fire<span className="text-[#F26E24]">Clip</span>
      </span>
    </span>
  );
}
