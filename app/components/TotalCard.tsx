import { formatBig } from "../utils";

interface Props {
  label: string;
  value: number;
  icon: string;
  accent?: boolean;
}

export default function TotalCard({ label, value, icon, accent }: Props) {
  const formatted = formatBig(value);
  const isLong = formatted.length > 6;

  return (
    <div className={`rounded-2xl p-4 flex flex-col gap-1 border border-[var(--border)]
      ${accent ? "bg-[var(--surface2)]" : "bg-[var(--surface)]"}`}>
      <div className="flex items-center gap-1.5 text-[var(--muted)] text-xs">
        <span className="text-base">{icon}</span>
        {label}
      </div>
      <div className={`font-bold tracking-tight leading-none mt-1
        ${isLong ? "text-2xl" : "text-3xl"} ig-text`}>
        {formatted}
      </div>
    </div>
  );
}
