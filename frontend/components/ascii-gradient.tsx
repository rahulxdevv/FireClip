"use client";

import { useEffect, useRef } from "react";

const GLYPHS = [" ", ".", ":", "-", "=", "+", "*", "#", "%", "@"];

/**
 * Lightweight 60fps ASCII gradient canvas inspired by PeakCut's hero backdrop.
 * Warm orange/peach/espresso field with gentle drift and subtle pointer ripple.
 */
export function AsciiGradient({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let width = 0;
    let height = 0;
    const cellW = 11;
    const cellH = 16;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = '600 12px ui-monospace, "Cascadia Code", Menlo, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
    }

    function draw(time: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.00075;
      const cols = Math.ceil(width / cellW);
      const rows = Math.ceil(height / cellH);

      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(1, rows - 1);
        const yFade = Math.sin(ny * Math.PI);
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols - 1);
          const xFade = Math.sin(nx * Math.PI);
          const dx = nx - pointerX;
          const dy = ny - pointerY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const wave =
            Math.sin(nx * 5.2 + t) * 0.35 +
            Math.cos(ny * 4.1 - t * 1.1) * 0.35 +
            Math.sin((nx + ny) * 6.5 - t * 0.9) * 0.3;
          const ripple = Math.max(0, 0.35 - dist) * 1.4;
          const v = Math.max(0, Math.min(1, (0.5 + wave * 0.5 + ripple) * yFade * Math.pow(xFade, 0.65)));

          const idx = Math.floor(v * (GLYPHS.length - 1));
          if (idx <= 0) continue;

          const alpha = 0.08 + v * 0.34;
          const green = Math.round(139 + (1 - v) * 65);
          const blue = Math.round(51 + (1 - v) * 75);
          ctx.fillStyle = `rgba(255, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          ctx.fillText(GLYPHS[idx], c * cellW + cellW / 2, r * cellH + cellH / 2);
        }
      }

      if (!prefersReduced) {
        raf = requestAnimationFrame(draw);
      }
    }

    function onMove(e: MouseEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointerY = (e.clientY - rect.top) / Math.max(1, rect.height);
    }

    resize();
    draw(0);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        maskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 76%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 76%, transparent 100%)",
      }}
    />
  );
}
