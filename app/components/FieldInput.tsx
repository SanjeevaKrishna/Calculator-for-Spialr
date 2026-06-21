"use client";
import KmbToggle from "./KmbToggle";

interface Props {
  label: string;
  icon: string;
  fieldKey: string;
  value: string;
  mult: number;
  onChange: (v: string) => void;
  onMultChange: (m: number) => void;
  onEnter?: () => void;
  autoFocus?: boolean;
}

export default function FieldInput({
  label, icon, fieldKey, value, mult,
  onChange, onMultChange, onEnter, autoFocus
}: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={`fi-${fieldKey}`} className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
        <span>{icon}</span>
        {label}
      </label>
      <div className="flex gap-2 items-center">
        <input
          id={`fi-${fieldKey}`}
          type="number"
          min="0"
          step="any"
          placeholder="0"
          value={value}
          autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onEnter?.()}
          className="flex-1 min-w-0 h-11 px-3 rounded-xl bg-[var(--surface2)] border border-[var(--border)]
            text-white text-sm focus:outline-none focus:border-[var(--ig-pink)] transition-colors"
        />
        <KmbToggle value={mult} onChange={onMultChange} />
      </div>
    </div>
  );
}
