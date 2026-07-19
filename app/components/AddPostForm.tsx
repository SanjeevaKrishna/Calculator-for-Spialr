"use client";
import { useRef, useEffect } from "react";
import { FormState, PostType } from "../types";
import FieldInput from "./FieldInput";
import { Plus } from "lucide-react";

interface Props {
  form: FormState;
  postNumber: number;
  onChange: (f: FormState) => void;
  onAdd: () => void;
}

const FIELDS = [
  { key: "views" as const, label: "Views", icon: "👁️", types: ["reel_views"] },
  { key: "likes" as const, label: "Likes", icon: "❤️", types: ["reel_stats", "photo"] },
  { key: "comments" as const, label: "Comments", icon: "💬", types: ["reel_stats", "photo"] },
  { key: "reposts" as const, label: "Reposts", icon: "🔁", types: ["reel_stats", "photo"] },
  { key: "shares" as const, label: "Shares", icon: "📤", types: ["reel_stats", "photo"] },
];

export default function AddPostForm({ form, postNumber, onChange, onAdd }: Props) {
  const set = (key: keyof FormState, val: string | number | Record<string, number>) =>
    onChange({ ...form, [key]: val });

  const setMult = (k: string, m: number) =>
    onChange({ ...form, mults: { ...form.mults, [k]: m } });

  const activeFields = FIELDS.filter(f => f.types.includes(form.type));
  const fieldRefs = useRef<Array<HTMLInputElement | null>>([]);
  const multFirstRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const addButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      fieldRefs.current[0]?.focus();
    });
    return () => cancelAnimationFrame(frameId);
  }, [postNumber, form.type]);

  const focusFirstFieldMult = () => {
    multFirstRefs.current[0]?.focus();
    if (!multFirstRefs.current[0]) fieldRefs.current[0]?.focus();
  };

  const focusLastFieldMult = () => {
    const lastIndex = activeFields.length - 1;
    multFirstRefs.current[lastIndex]?.focus();
    if (!multFirstRefs.current[lastIndex]) fieldRefs.current[lastIndex]?.focus();
  };

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onAdd(); }}
      className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
        <span className="text-sm font-semibold text-[var(--muted)]">
          Add post #{postNumber}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {activeFields.map((f, i) => (
          <FieldInput
            key={f.key}
            label={f.label}
            icon={f.icon}
            fieldKey={f.key}
            value={form[f.key as keyof FormState] as string}
            mult={form.mults[f.key] ?? 1}
            onChange={(v) => set(f.key as keyof FormState, v)}
            onMultChange={(m) => setMult(f.key, m)}
            onEnter={onAdd}
            autoFocus={i === 0}
            inputRef={(el) => { fieldRefs.current[i] = el; }}
            multFirstRef={(el) => { multFirstRefs.current[i] = el; }}
            onArrowDown={() => multFirstRefs.current[i]?.focus()}
            onArrowUp={() => {
              if (i > 0) {
                multFirstRefs.current[i - 1]?.focus() ?? fieldRefs.current[i - 1]?.focus();
              }
            }}
            onMultArrowDown={() => {
              if (i + 1 < activeFields.length) {
                fieldRefs.current[i + 1]?.focus();
              } else {
                addButtonRef.current?.focus();
              }
            }}
            onMultArrowUp={() => fieldRefs.current[i]?.focus()}
          />
        ))}
      </div>

      <button
        ref={addButtonRef}
        type="submit"
        className="w-full h-12 rounded-xl ig-gradient text-white font-semibold text-sm
          flex items-center justify-center gap-2 btn-scale hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ig-pink)]"
      >
        <Plus size={18} />
        Add post #{postNumber}
      </button>
    </form>
  );
}
