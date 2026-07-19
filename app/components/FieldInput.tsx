"use client";
import type { KeyboardEvent } from "react";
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
  inputRef?: (el: HTMLInputElement | null) => void;
  multFirstRef?: (el: HTMLButtonElement | null) => void;
  onArrowDown?: () => void;
  onArrowUp?: () => void;
  onMultArrowDown?: () => void;
  onMultArrowUp?: () => void;
}

export default function FieldInput({
  label, icon, fieldKey, value, mult,
  onChange, onMultChange, onEnter, autoFocus,
  inputRef, multFirstRef, onArrowDown, onArrowUp, onMultArrowDown, onMultArrowUp
}: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={`fi-${fieldKey}`} className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
        <span>{icon}</span>
        {label}
      </label>
      <div className="flex flex-col gap-2">
        <input
          ref={inputRef}
          id={`fi-${fieldKey}`}
          type="number"
          min="0"
          step="any"
          placeholder="0"
          value={value}
          autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onEnter?.();
            }
            const key = e.key.toLowerCase();
            if (e.key === "ArrowDown" || key === "s") {
              e.preventDefault();
              onArrowDown?.();
            }
            if (e.key === "ArrowUp" || key === "w") {
              e.preventDefault();
              onArrowUp?.();
            }
            if (key === "d") {
              e.preventDefault();
              onArrowDown?.();
            }
            if (key === "a") {
              e.preventDefault();
              onArrowUp?.();
            }
          }}
          className="flex-1 min-w-0 h-12 px-4 rounded-2xl bg-[var(--surface2)] border border-[var(--border)]
            text-white text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ig-pink)] transition-colors"
        />
        <KmbToggle
          value={mult}
          onChange={onMultChange}
          firstButtonRef={multFirstRef}
          onArrowDown={onMultArrowDown}
          onArrowUp={onMultArrowUp}
        />
      </div>
    </div>
  );
}
