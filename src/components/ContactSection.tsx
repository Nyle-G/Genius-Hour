"use client";

import { personalData } from "@/data/personal";
import SocialLinks from "./SocialLinks";
import FadeIn from "./FadeIn";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <FadeIn>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Get in Touch</h2>
          <p className="mt-4 text-slate-600">
            I&apos;m always open to connecting — whether it&apos;s about venture capital, technology, or
            new opportunities.
          </p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <a
            href={`mailto:${personalData.email}`}
            className="mt-6 inline-block rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-blue-700"
          >
            {personalData.email}
          </a>
          <div className="mt-8 flex justify-center">
            <SocialLinks />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
