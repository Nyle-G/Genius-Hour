"use client";

import { personalData } from "@/data/personal";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import MeshGradientBackground from "./MeshGradientBackground";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center overflow-hidden">
      {/* Animated mesh gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <MeshGradientBackground />
      </div>

      {/* Frosted glass card for text content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl border border-white/50 bg-white/85 px-10 py-8 shadow-xl shadow-black/10 backdrop-blur-2xl sm:px-14 sm:py-12"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
        >
          {personalData.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="mt-4 text-base font-medium text-slate-500 sm:text-lg"
        >
          {personalData.tagline}
        </motion.p>

        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-8 py-3 text-base font-semibold text-blue-700 transition-all hover:border-blue-300 hover:bg-blue-100 hover:text-blue-800"
        >
          More About Me
          <ArrowDown className="h-4 w-4" />
        </motion.a>
      </motion.div>
    </section>
  );
}
