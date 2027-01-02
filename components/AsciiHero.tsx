"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import logo from "@/public/gpk_logo_new.webp";
import { animateLogo } from "./asciiRenderer";

export default function AsciiHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const output = canvas.current;
    const button = trigger.current;
    if (!output || !button) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const update = () => {
      stop?.();
      stop = motion.matches ? undefined : animateLogo(output, button);
    };
    update();
    motion.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      stop?.();
    };
  }, []);

  return (
    <div className="relative size-full overflow-hidden group">
      <Image
        src={logo}
        alt="Graphics Programming Knights logo"
        className="size-full scale-120 object-contain group-has-[canvas[data-ready]]:opacity-0"
        unoptimized
        priority
      />
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="absolute inset-0 size-full"
      />
      <button
        type="button"
        ref={trigger}
        aria-label="Pulse the GPK logo"
        className="absolute inset-x-[6%] top-[16%] bottom-[17%] hidden cursor-pointer rounded-xl touch-manipulation group-has-[canvas[data-ready]]:block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-light"
      />
    </div>
  );
}
