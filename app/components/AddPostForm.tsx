"use client";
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
  { key: "views" as const, label: "Views", icon: "👁️", reelOnly: true },
  { key: "likes" as const, label: "Likes", icon: "❤️" },
  { key: "comments" as const, label: "Comments", icon: "💬" },
  { key: "reposts" as const, label: "Reposts", icon: "🔁" },
  { key: "shares" as const, label: "Shares", icon: "📤" },
];

export default function AddPostForm({ form, postNumber, onChange, onAdd }: Props) {
  const set = (key: keyof FormState, val: string | number | Record<string, number>) =>
    onChange({ ...form, [key]: val });

  const setMult = (k: string, m: number) =>
    onChange({ ...form, mults: { ...form.mults, [k]: m } });

  const activeFields = FIELDS.filter(f => !f.reelOnly || form.type === "reel");

  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[var(--muted)]">
          Add post #{postNumber}
        </span>
        <div className="flex gap-2">
          {(["reel", "photo"] as PostType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => set("type", t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all btn-scale
                ${form.type === t
                  ? "ig-gradient text-white"
                  : "bg-[var(--surface2)] text-[var(--muted)] border border-[var(--border)]"}`}
            >
              {t === "reel" ? "▶ Reel" : "🖼 Photo"}
            </button>
          ))}
        </div>
      </div>

      <input
        type="text"
        placeholder="Post label (optional, e.g. 'Beach reel Dec 2024')"
        value={form.label}
        onChange={(e) => set("label", e.target.value)}
        className="h-10 px-3 rounded-xl bg-[var(--surface2)] border border-[var(--border)]
          text-white text-sm placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--ig-pink)] transition-colors"
      />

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
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="w-full h-12 rounded-xl ig-gradient text-white font-semibold text-sm
          flex items-center justify-center gap-2 btn-scale hover:opacity-90 transition-opacity"
      >
        <Plus size={18} />
        Add post #{postNumber}
      </button>
    </div>
  );
}
