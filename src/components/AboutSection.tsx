"use client";

import { personalData } from "@/data/personal";
import FadeIn from "./FadeIn";

export default function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">About</h2>
        </FadeIn>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          <FadeIn delay={0.1} className="md:col-span-2">
            {personalData.aboutParagraphs.map((paragraph, i) => (
              <p key={i} className="mt-4 leading-relaxed text-slate-600 first:mt-0">
                {paragraph}
              </p>
            ))}
          </FadeIn>
          <FadeIn delay={0.2} className="flex items-start justify-center">
            <div className="flex h-48 w-48 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-sm text-slate-400">
              Your Photo
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
