export default function SkillBadge({ label }: { label: string }) {
  return (
    <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
      {label}
    </span>
  );
}
