import { Post } from "../types";
import { formatSmall } from "../utils";
import { Trash2 } from "lucide-react";

interface Props {
  post: Post;
  index: number;
  onDelete: () => void;
}

const STATS = [
  { key: "views" as const, icon: "👁️", label: "views", reelOnly: true },
  { key: "likes" as const, icon: "❤️", label: "likes" },
  { key: "comments" as const, icon: "💬", label: "comments" },
  { key: "reposts" as const, icon: "🔁", label: "reposts" },
  { key: "shares" as const, icon: "📤", label: "shares" },
];

export default function PostCard({ post, index, onDelete }: Props) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 flex gap-3 text-sm">
      <div className="flex flex-col items-center gap-2 pt-0.5 min-w-[3rem]">
        <span className="text-xs font-semibold text-[var(--muted)] w-7 text-center">
          #{index + 1}
        </span>
        <div className={`text-xs px-2 py-0.5 rounded-full font-semibold
          ${post.type === "reel"
            ? "bg-blue-500/15 text-blue-400"
            : "bg-green-500/15 text-green-400"}`}>
          {post.type === "reel" ? "▶" : "🖼"}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        {post.label && (
          <div className="text-xs text-[var(--muted)] mb-2 truncate">{post.label}</div>
        )}
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          {STATS.filter(s => !s.reelOnly || post.type === "reel").map((s) => (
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
