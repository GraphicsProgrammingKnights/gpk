"use client";

import Image from "next/image";
import { motion } from "motion/react";
import gpkTriangleLogo from "@/public/gpk_logo_new.webp";

export default function AsciiHero() {
  return (
    <div className="flex items-center justify-center w-full h-full overflow-hidden">
      <motion.div
        className="relative w-full h-full motion-reduce:transform-[scale(1.2)]!"
        initial={{ scale: 0 }}
        animate={{ scale: 1.2 }}
        transition={{ type: "spring", stiffness: 100, damping: 10, mass: 1 }}
      >
        <Image
          src={gpkTriangleLogo}
          alt="Graphics Programming Knights logo"
          className="w-full h-full object-contain"
          unoptimized
          priority
        />
      </motion.div>
    </div>
  );
}
