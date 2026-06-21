"use client";
import { useState, useCallback } from "react";
import { formatBig } from "../utils";
import { Delete } from "lucide-react";

type Op = "+" | "-" | "×" | "÷" | null;

interface CalcState {
  display: string;
  prev: string;
  op: Op;
  expr: string;
  justEval: boolean;
  mult: number;
}

const INIT: CalcState = {
  display: "0", prev: "", op: null, expr: "", justEval: false, mult: 1,
};

const SCALE_OPTS = [
  { label: "Normal", val: 1 },
  { label: "K", val: 1_000 },
  { label: "M", val: 1_000_000 },
  { label: "B", val: 1_000_000_000 },
];

export default function Calculator() {
  const [c, setC] = useState<CalcState>(INIT);

  const upd = (partial: Partial<CalcState>) => setC(p => ({ ...p, ...partial }));

  const displayValue = useCallback(() => {
    const n = parseFloat(c.display);
    if (isNaN(n) || c.display === "Error") return c.display;
    if (c.mult === 1) return c.display;
    return formatBig(n * c.mult);
  }, [c.display, c.mult]);

  const press = (key: string) => {
    setC((prev) => {
      const p = { ...prev };

      if (key === "AC") return { ...INIT, mult: p.mult };

      if (key === "⌫") {
        if (p.justEval) return { ...p, display: "0", justEval: false };
        const nd = p.display.length > 1 ? p.display.slice(0, -1) : "0";
        return { ...p, display: nd };
      }

      if (key === "±") {
        const n = parseFloat(p.display);
        return { ...p, display: String(-n || 0) };
      }

      if (key === "%") {
        const n = parseFloat(p.display);
        return { ...p, display: String(n / 100) };
      }

      if (["+", "-", "×", "÷"].includes(key)) {
        return {
          ...p,
          prev: p.display,
          op: key as Op,
          expr: p.display + " " + key,
          justEval: false,
        };
      }

      if (key === "=") {
        if (!p.op || !p.prev) return p;
        const a = parseFloat(p.prev);
        const b = parseFloat(p.display);
        let r: number;
        switch (p.op) {
          case "+": r = a + b; break;
          case "-": r = a - b; break;
          case "×": r = a * b; break;
          case "÷": if (b === 0) return { ...p, display: "Error", expr: "Cannot divide by 0", op: null, prev: "", justEval: true }; r = a / b; break;
          default: return p;
        }
        const rounded = Math.round(r * 1e10) / 1e10;
        return {
          ...p,
          display: String(rounded),
          expr: `${p.prev} ${p.op} ${p.display} =`,
          op: null, prev: "", justEval: true,
        };
      }

      if (key === ".") {
        if (p.justEval) return { ...p, display: "0.", justEval: false };
        if (p.display.includes(".")) return p;
        return { ...p, display: p.display + ".", justEval: false };
      }

      // digit
      if (p.justEval) return { ...p, display: key, justEval: false };
      const nd = p.display === "0" ? key : p.display + key;
      return { ...p, display: nd };
    });
  };

  const ROWS = [
    ["AC", "±", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", "⌫", ".", "="],
  ];

  const isOp = (k: string) => ["÷", "×", "-", "+"].includes(k);
  const isAct = (k: string) => k === "=";
  const isMuted = (k: string) => ["AC", "±", "%"].includes(k);

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden">
        <div className="px-5 pt-5 pb-4 min-h-[110px] flex flex-col justify-end gap-1">
          <div className="text-xs text-[var(--muted)] min-h-[18px] truncate font-mono">
            {c.expr || "\u00a0"}
          </div>
          <div className="text-4xl font-bold tracking-tight text-right break-all leading-tight ig-text">
            {displayValue()}
          </div>
        </div>

        <div className="flex gap-2 px-4 pb-3 border-b border-[var(--border)]">
          <span className="text-xs text-[var(--muted)] self-center mr-1">Scale:</span>
          {SCALE_OPTS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => upd({ mult: s.val })}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all btn-scale
                ${c.mult === s.val
                  ? "ig-gradient text-white"
                  : "bg-[var(--surface2)] text-[var(--muted)] border border-[var(--border)]"}`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4">
          {ROWS.map((row) =>
            row.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => press(key)}
                className={`h-16 text-lg font-semibold transition-all btn-scale
                  border-b border-r border-[var(--border)]
                  last:border-r-0
                  ${isAct(key)
                    ? "ig-gradient text-white text-2xl"
                    : isOp(key)
                    ? "text-[var(--ig-orange)] bg-[var(--surface)]"
                    : isMuted(key)
                    ? "text-[var(--muted)] bg-[var(--surface2)]"
                    : "text-white bg-[var(--surface)] hover:bg-[var(--surface2)]"}
                  active:opacity-70`}
              >
                {key === "⌫" ? <Delete size={18} className="mx-auto" /> : key}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
