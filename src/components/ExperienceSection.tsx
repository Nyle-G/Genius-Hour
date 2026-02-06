"use client";

import { personalData } from "@/data/personal";
import ExperienceCard from "./ExperienceCard";
import FadeIn, { StaggerContainer, StaggerItem } from "./FadeIn";
import { TrendingUp, FlaskConical } from "lucide-react";
import Image from "next/image";

export default function ExperienceSection() {
  const financeOther = personalData.otherExperiences.filter(
    (e) => e.category === "finance"
  );
  const researchOther = personalData.otherExperiences.filter(
    (e) => e.category === "research"
  );

  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Experience</h2>
          <p className="mt-2 text-slate-500">Where I&rsquo;ve worked</p>
        </FadeIn>

        {/* Horizontal cards — left (most recent) to right */}
        <StaggerContainer className="mt-10 flex gap-4 overflow-x-auto pt-2 pb-4 -mx-6 px-6 snap-x snap-mandatory scrollbar-hide">
          {personalData.experiences.map((exp, i) => (
            <StaggerItem key={i} className="snap-start">
              <ExperienceCard experience={exp} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Timeline indicator */}
        <div className="mt-3 hidden items-center gap-3 md:flex">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-[11px] font-semibold text-blue-700">Present</span>
          <div className="h-px flex-1 bg-gradient-to-r from-blue-200 to-slate-200" />
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-500">2019</span>
        </div>

        {/* Other Experience — two columns */}
        <FadeIn delay={0.2} className="mt-16">
          <h3 className="text-lg font-semibold text-slate-900">Other Experience</h3>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {/* Finance Column */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                </div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Finance &amp; Investing
                </h4>
              </div>
              <div className="space-y-3">
                {financeOther.map((exp, i) => (
                  <div
                    key={i}
                    className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50"
                  >
                    {exp.logo && (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                        <Image src={exp.logo} alt={`${exp.organization} logo`} width={28} height={28} className="object-contain" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900">{exp.title}</p>
                      <p className="mt-0.5 text-sm text-slate-600">{exp.organization}</p>
                      <p className="mt-1 text-xs text-slate-500">{exp.period}</p>
                      {exp.detail && (
                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                          {exp.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Research Column */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
                  <FlaskConical className="h-4 w-4 text-purple-600" />
                </div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Research
                </h4>
              </div>
              <div className="space-y-3">
                {researchOther.map((exp, i) => (
                  <div
                    key={i}
                    className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50"
                  >
                    {exp.logo && (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                        <Image src={exp.logo} alt={`${exp.organization} logo`} width={28} height={28} className="object-contain" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900">{exp.title}</p>
                      <p className="mt-0.5 text-sm text-slate-600">{exp.organization}</p>
                      <p className="mt-1 text-xs text-slate-500">{exp.period}</p>
                      {exp.detail && (
                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                          {exp.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
