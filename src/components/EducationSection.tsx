"use client";

import { personalData } from "@/data/personal";
import FadeIn, { StaggerContainer, StaggerItem } from "./FadeIn";
import { GraduationCap } from "lucide-react";
import Image from "next/image";

export default function EducationSection() {
  // Main education: Harvard and Greenwich High School
  const mainEducation = personalData.education.filter(
    (e) => e.school === "Harvard University" || e.school === "Greenwich High School"
  );
  // Other education: Juilliard, MIT
  const otherEducation = personalData.education.filter(
    (e) => e.school !== "Harvard University" && e.school !== "Greenwich High School"
  );

  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Education</h2>
        </FadeIn>

        {/* Main Education — clean cards */}
        <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2">
          {mainEducation.map((edu) => (
            <StaggerItem key={edu.school}>
              <div className="rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                    {edu.logo ? (
                      <Image
                        src={edu.logo}
                        alt={`${edu.school} logo`}
                        width={28}
                        height={28}
                        className="object-contain"
                      />
                    ) : (
                      <GraduationCap className="h-5 w-5 text-slate-500" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{edu.school}</h3>
                    <p className="mt-0.5 text-sm text-slate-600">{edu.degree}</p>
                    <p className="mt-0.5 text-sm text-slate-500">{edu.period}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Other Education */}
        {otherEducation.length > 0 && (
          <FadeIn delay={0.2} className="mt-10">
            <h3 className="text-lg font-semibold text-slate-900">Other Education</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {otherEducation.map((edu) => (
                <div
                  key={edu.school}
                  className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white px-5 py-4 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-50">
                    {edu.logo ? (
                      <Image
                        src={edu.logo}
                        alt={`${edu.school} logo`}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    ) : (
                      <GraduationCap className="h-4 w-4 text-slate-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{edu.school}</p>
                    <p className="text-sm text-slate-600">
                      {edu.degree}
                      <span className="text-slate-300"> · </span>
                      {edu.period}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
