import type { Experience } from "@/data/personal";
import Image from "next/image";

export default function ExperienceCard({ experience }: { experience: Experience }) {
  const isFinance = experience.type === "finance";
  const initials = experience.organization
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="group flex h-[280px] w-[240px] shrink-0 flex-col rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-lg hover:shadow-blue-200/60">
      {/* Logo */}
      <div className="mb-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
        {experience.logo ? (
          <Image
            src={experience.logo}
            alt={`${experience.organization} logo`}
            width={32}
            height={32}
            className="object-contain"
          />
        ) : (
          <span className="text-sm font-bold text-slate-400">{initials}</span>
        )}
      </div>

      {/* Company */}
      <p className="text-sm font-semibold text-slate-900">{experience.organization}</p>

      {/* Title */}
      <p className="mt-1 text-sm text-slate-600">{experience.title}</p>

      {/* Period + badge */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500">{experience.period}</span>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
            isFinance
              ? "bg-blue-100 text-blue-700"
              : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {isFinance ? "Finance" : "Tech"}
        </span>
      </div>

      {/* Description */}
      <div className="mt-auto border-t border-slate-100 pt-3">
        {experience.description.length > 0 && (
          <p className="text-xs leading-relaxed text-slate-500">
            {experience.description[0]}
          </p>
        )}
      </div>
    </div>
  );
}
