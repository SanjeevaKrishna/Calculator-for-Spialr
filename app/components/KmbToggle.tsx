"use client";

interface Props {
  value: number;
  onChange: (m: number) => void;
}

const OPTS = [
  { label: "1", val: 1 },
  { label: "K", val: 1_000 },
  { label: "M", val: 1_000_000 },
  { label: "B", val: 1_000_000_000 },
];

export default function KmbToggle({ value, onChange }: Props) {
  return (
    <div className="flex gap-1">
      {OPTS.map((o) => (
        <button
          key={o.label}
          type="button"
          onClick={() => onChange(o.val)}
          className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all btn-scale
            ${value === o.val
              ? "ig-gradient text-white"
              : "bg-[var(--surface2)] text-[var(--muted)] hover:text-white border border-[var(--border)]"
            }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
