import { Post, PostType } from "../types";
import { formatSmall } from "../utils";
import { Trash2 } from "lucide-react";

interface Props {
  post: Post;
  index: number;
  onDelete: () => void;
  isRecent?: boolean;
}

const STATS = [
  { key: "views" as const, icon: "👁️", label: "views", types: ["reel_views"] },
  { key: "likes" as const, icon: "❤️", label: "likes", types: ["reel_stats", "photo"] },
  { key: "comments" as const, icon: "💬", label: "comments", types: ["reel_stats", "photo"] },
  { key: "reposts" as const, icon: "🔁", label: "reposts", types: ["reel_stats", "photo"] },
  { key: "shares" as const, icon: "📤", label: "shares", types: ["reel_stats", "photo"] },
];

export default function PostCard({ post, index, onDelete, isRecent }: Props) {
  return (
    <div className={`bg-[var(--surface)] border rounded-2xl p-4 flex gap-3 text-sm transition-all duration-300
      ${isRecent 
        ? "border-[var(--ig-pink)] shadow-lg shadow-[var(--ig-pink)]/10 ring-1 ring-[var(--ig-pink)]/50" 
        : "border-[var(--border)]"}`}>
      <div className="flex flex-col items-center gap-2 pt-0.5 min-w-[3rem]">
        <span className="text-xs font-semibold text-[var(--muted)] w-7 text-center">
          #{index + 1}
        </span>
        {isRecent && (
          <span className="text-[9px] ig-gradient text-white px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider scale-95 select-none animate-pulse">
            New
          </span>
        )}
        <div className={`text-[10px] px-2 py-0.5 rounded-full font-semibold whitespace-nowrap
          ${post.type === "reel_views"
            ? "bg-blue-500/15 text-blue-400"
            : post.type === "reel_stats"
            ? "bg-purple-500/15 text-purple-400"
            : "bg-green-500/15 text-green-400"}`}>
          {post.type === "reel_views" ? "▶ Views" : post.type === "reel_stats" ? "▶ Stats" : "🖼 Photo"}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          {STATS.filter(s => s.types.includes(post.type)).map((s) => (
            <span key={s.key} className="text-sm flex items-center gap-1">
              <span className="text-base leading-none">{s.icon}</span>
              <strong className="text-white font-semibold">{formatSmall(post[s.key])}</strong>
              <span className="text-[var(--muted)] text-xs">{s.label}</span>
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={onDelete}
        aria-label="Delete post"
        className="text-[var(--muted)] hover:text-red-400 transition-colors p-1 rounded-lg flex-shrink-0 btn-scale"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
