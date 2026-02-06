"use client";

import { motion } from "framer-motion";

export default function SectionDivider() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <motion.div
        className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
      />
    </div>
  );
}
