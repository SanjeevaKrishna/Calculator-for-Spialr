"use client";
import { useState } from "react";
import { Post, FormState, Totals } from "../types";
import { parseVal, uid } from "../utils";
import TotalCard from "./TotalCard";
import AddPostForm from "./AddPostForm";
import PostCard from "./PostCard";
import { Camera, Trash2 } from "lucide-react";

const INIT_FORM: FormState = {
  type: "reel",
  views: "", likes: "", comments: "", reposts: "", shares: "", label: "",
  mults: { views: 1, likes: 1, comments: 1, reposts: 1, shares: 1 },
};

const TOTAL_CARDS = [
  { key: "views" as const, label: "Total Views", icon: "👁️" },
  { key: "likes" as const, label: "Total Likes", icon: "❤️" },
  { key: "comments" as const, label: "Total Comments", icon: "💬" },
  { key: "reposts" as const, label: "Total Reposts", icon: "🔁" },
  { key: "shares" as const, label: "Total Shares", icon: "📤" },
];

function calcTotals(posts: Post[]): Totals {
  return posts.reduce<Totals>(
    (t, p) => ({
      views: t.views + p.views,
      likes: t.likes + p.likes,
      comments: t.comments + p.comments,
      reposts: t.reposts + p.reposts,
      shares: t.shares + p.shares,
      reels: t.reels + (p.type === "reel" ? 1 : 0),
      photos: t.photos + (p.type === "photo" ? 1 : 0),
    }),
    { views: 0, likes: 0, comments: 0, reposts: 0, shares: 0, reels: 0, photos: 0 }
  );
}

export default function AnalyticsTracker() {
  const [celeb, setCeleb] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState<FormState>(INIT_FORM);

  const totals = calcTotals(posts);

  const addPost = () => {
    const isReel = form.type === "reel";
    const post: Post = {
      id: uid(),
      type: form.type,
      views: isReel ? parseVal(form.views, form.mults.views) : 0,
      likes: parseVal(form.likes, form.mults.likes),
      comments: parseVal(form.comments, form.mults.comments),
      reposts: parseVal(form.reposts, form.mults.reposts),
      shares: parseVal(form.shares, form.mults.shares),
      label: form.label || undefined,
    };
    setPosts((p) => [...p, post]);
    setForm({ ...INIT_FORM, type: form.type });
  };

  const deletePost = (id: string) => setPosts((p) => p.filter((x) => x.id !== id));
  const clearAll = () => { setPosts([]); setCeleb(""); setForm(INIT_FORM); };

  return (
    <div className="grid gap-5 md:grid-cols-[60%_40%] lg:grid-cols-[65%_35%] xl:grid-cols-[68%_32%] md:items-start">
      <div className="flex flex-col gap-5">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl ig-gradient flex items-center justify-center flex-shrink-0">
            <Camera size={20} className="text-white" />
          </div>
          <input
            type="text"
            placeholder="Creator name (e.g. Rashmika Mandanna)"
            value={celeb}
            onChange={(e) => setCeleb(e.target.value)}
            className="flex-1 bg-transparent text-white text-sm placeholder:text-[var(--muted)] focus:outline-none"
          />
          {posts.length > 0 && (
            <button
              onClick={clearAll}
              className="text-[var(--muted)] hover:text-red-400 transition-colors btn-scale"
              aria-label="Clear all"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {TOTAL_CARDS.map((c) => (
            <TotalCard key={c.key} label={c.label} value={totals[c.key]} icon={c.icon} />
          ))}
          <TotalCard
            label="Posts tracked"
            value={posts.length}
            icon="📋"
            accent
          />
        </div>

        <AddPostForm
          form={form}
          postNumber={posts.length + 1}
          onChange={setForm}
          onAdd={addPost}
        />
      </div>

      <div className="flex flex-col gap-3">
        {posts.length > 0 ? (
          <>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[var(--muted)]">
                Posts added
              </span>
              <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                <span className="bg-blue-500/15 text-blue-400 px-2 py-0.5 rounded-full font-semibold">
                  {totals.reels} reels
                </span>
                <span className="bg-green-500/15 text-green-400 px-2 py-0.5 rounded-full font-semibold">
                  {totals.photos} photos
                </span>
              </div>
            </div>
            {[...posts].reverse().map((post, ri) => (
              <PostCard
                key={post.id}
                post={post}
                index={posts.length - 1 - ri}
                onDelete={() => deletePost(post.id)}
              />
            ))}
          </>
        ) : (
          <div className="text-center py-10 text-[var(--muted)] text-sm">
            <div className="text-4xl mb-3">📊</div>
            No posts yet — add your first post above
          </div>
        )}
      </div>
    </div>
  );
}
