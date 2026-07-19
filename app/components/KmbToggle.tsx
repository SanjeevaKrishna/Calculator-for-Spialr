"use client";

import type { KeyboardEvent } from "react";
import { useRef } from "react";

interface Props {
  value: number;
  onChange: (m: number) => void;
  firstButtonRef?: (el: HTMLButtonElement | null) => void;
  onArrowDown?: () => void;
  onArrowUp?: () => void;
}

const OPTS = [
  { label: "1", val: 1 },
  { label: "K", val: 1_000 },
  { label: "M", val: 1_000_000 },
  { label: "B", val: 1_000_000_000 },
];

export default function KmbToggle({ value, onChange, firstButtonRef, onArrowDown, onArrowUp }: Props) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusIndex = (nextIndex: number) => {
    const nextButton = buttonRefs.current[nextIndex];
    nextButton?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const key = e.key.toLowerCase();
    if (e.key === "ArrowDown" || key === "s") {
      e.preventDefault();
      onArrowDown?.();
      return;
    }
    if (e.key === "ArrowUp" || key === "w") {
      e.preventDefault();
      onArrowUp?.();
      return;
    }
    
    if (e.key === "ArrowRight" || key === "d") {
      e.preventDefault();
      if (index === OPTS.length - 1) {
        onArrowDown?.();
      } else {
        onChange(OPTS[index + 1].val);
        focusIndex(index + 1);
      }
      return;
    }

    if (e.key === "ArrowLeft" || key === "a") {
      e.preventDefault();
      if (index === 0) {
        onArrowUp?.();
      } else {
        onChange(OPTS[index - 1].val);
        focusIndex(index - 1);
      }
      return;
    }
  };

  return (
    <div className="flex gap-1" role="radiogroup" aria-label="Value multiplier">
      {OPTS.map((o, index) => (
        <button
          key={o.label}
          ref={(element) => {
            buttonRefs.current[index] = element;
            if (index === 0) firstButtonRef?.(element);
          }}
          type="button"
          role="radio"
          aria-checked={value === o.val}
          aria-label={o.label === "1" ? "Multiplier 1" : `Multiplier ${o.label}`}
          onClick={() => onChange(o.val)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all btn-scale focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ig-pink)]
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
