"use client";

import { useEffect, useRef } from "react";

const spacing = 24;
const radius = 156;
const fadeMs = 350;

export default function DotMatrix() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const interactive = matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const color = getComputedStyle(canvas).color;
    let dots: { x: number; y: number; light: number }[] = [];
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let previous = 0;

    // Redraw only the affected cells. A dot keeps its center as its light fades.
    const paint = (x: number, y: number, light: number) => {
      ctx.clearRect(x - 11, y - 11, 22, 22);
      ctx.globalAlpha = 0.16 + 0.84 * light;
      ctx.shadowBlur = light * 8;
      ctx.beginPath();
      ctx.arc(x, y, 1.25 + 0.5 * light, 0, Math.PI * 2);
      ctx.fill();
    };

    const draw = (now: number) => {
      frame = 0;
      const decay = Math.max(0, now - previous) / fadeMs;
      previous = now;
      let fading = false;
      for (const dot of dots) {
        const distance = pointer
          ? ((pointer.x - dot.x) ** 2 + (pointer.y - dot.y) ** 2) / radius ** 2
          : 1;
        const target = Math.max(0, 1 - distance) ** 2;
        const light = Math.max(target, dot.light - decay);
        if (light > target) fading = true;
        if (light === dot.light) continue;
        dot.light = light;
        paint(dot.x, dot.y, light);
      }
      if (fading) frame = requestAnimationFrame(draw);
    };

    const update = (next: typeof pointer) => {
      pointer = next;
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
    const leave = () => update(null);
    const move = (event: PointerEvent) => {
      if (interactive.matches && event.pointerType === "mouse") {
        update({ x: event.clientX, y: event.clientY });
      }
    };

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      const ratio = Math.min(devicePixelRatio, 2);
      const { clientWidth: width, clientHeight: height } = canvas;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.scale(ratio, ratio);
      ctx.fillStyle = ctx.shadowColor = color;
      dots = [];
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          dots.push({ x, y, light: 0 });
          paint(x, y, 0);
        }
      }
    };

    reset();
    window.addEventListener("resize", reset);
    window.addEventListener("pointermove", move);
    window.addEventListener("blur", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    interactive.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", reset);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
      interactive.removeEventListener("change", reset);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 size-full text-accent-light"
    />
  );
}
