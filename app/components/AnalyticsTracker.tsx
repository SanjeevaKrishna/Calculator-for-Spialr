"use client";
import { useState } from "react";
import { Post, FormState, Totals, PostType } from "../types";
import { parseVal, uid } from "../utils";
import TotalCard from "./TotalCard";
import AddPostForm from "./AddPostForm";
import PostCard from "./PostCard";
import { Camera, Trash2 } from "lucide-react";

const INIT_FORM: FormState = {
  type: "reel_views",
  views: "", likes: "", comments: "", reposts: "", shares: "", label: "",
  mults: { views: 1, likes: 1, comments: 1, reposts: 1, shares: 1 },
};

const TOTAL_CARDS = [
  { key: "reelViews" as const, label: "Total Reel Views", icon: "👁️" },
  { key: "reelLikes" as const, label: "Total Reel Likes", icon: "❤️" },
  { key: "photoLikes" as const, label: "Total Photo Likes", icon: "📸" },
  { key: "combinedComments" as const, label: "Combined Comments", icon: "💬" },
  { key: "combinedReposts" as const, label: "Combined Reposts", icon: "🔁" },
  { key: "combinedShares" as const, label: "Combined Shares", icon: "📤" },
];

function calcTotals(posts: Post[]): Totals {
  return posts.reduce<Totals>(
    (t, p) => ({
      reelViews: t.reelViews + (p.type === "reel_views" ? p.views : 0),
      reelLikes: t.reelLikes + (p.type === "reel_stats" ? p.likes : 0),
      photoLikes: t.photoLikes + (p.type === "photo" ? p.likes : 0),
      combinedComments: t.combinedComments + p.comments,
      combinedReposts: t.combinedReposts + p.reposts,
      combinedShares: t.combinedShares + p.shares,
      reelViewsCount: t.reelViewsCount + (p.type === "reel_views" ? 1 : 0),
      reelStatsCount: t.reelStatsCount + (p.type === "reel_stats" ? 1 : 0),
      photosCount: t.photosCount + (p.type === "photo" ? 1 : 0),
    }),
    {
      reelViews: 0,
      reelLikes: 0,
      photoLikes: 0,
      combinedComments: 0,
      combinedReposts: 0,
      combinedShares: 0,
      reelViewsCount: 0,
      reelStatsCount: 0,
      photosCount: 0,
    }
  );
}

export default function AnalyticsTracker() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState<FormState>(INIT_FORM);

  const totals = calcTotals(posts);

  const addPost = () => {
    const type = form.type;
    const post: Post = {
      id: uid(),
      type: type,
      views: type === "reel_views" ? parseVal(form.views, form.mults.views) : 0,
      likes: type === "reel_views" ? 0 : parseVal(form.likes, form.mults.likes),
      comments: type === "reel_views" ? 0 : parseVal(form.comments, form.mults.comments),
      reposts: type === "reel_views" ? 0 : parseVal(form.reposts, form.mults.reposts),
      shares: type === "reel_views" ? 0 : parseVal(form.shares, form.mults.shares),
    };
    setPosts((p) => [...p, post]);
    setForm({ ...INIT_FORM, type: form.type });
  };

  const deletePost = (id: string) => setPosts((p) => p.filter((x) => x.id !== id));
  const clearAll = () => { setPosts([]); setForm(INIT_FORM); };

  return (
    <div className="flex flex-col gap-5">
      {/* Type Switcher Segmented Control */}
      <div className="flex bg-[var(--surface)] p-1 rounded-2xl border border-[var(--border)] w-full sm:w-auto self-start">
        {([
          { id: "reel_views" as PostType, label: "▶ Reel Views" },
          { id: "reel_stats" as PostType, label: "▶ Reel Stats" },
          { id: "photo" as PostType, label: "🖼 Photo" },
        ]).map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setForm(f => ({ ...f, type: id }))}
            className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-xl text-sm font-semibold transition-all btn-scale
              ${form.type === id
                ? "ig-gradient text-white shadow-md shadow-[var(--ig-pink)]/15"
                : "text-[var(--muted)] hover:text-white"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-[60%_40%] lg:grid-cols-[65%_35%] xl:grid-cols-[68%_32%] md:items-start">
        <div className="flex flex-col gap-5">
          <AddPostForm
            form={form}
            postNumber={posts.length + 1}
            onChange={setForm}
            onAdd={addPost}
          />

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
        </div>

        <div className="flex flex-col gap-3">
          {posts.length > 0 ? (
            <>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-[var(--muted)]">
                    Posts added
                  </span>
                  <button
                    onClick={clearAll}
                    className="text-[var(--muted)] hover:text-red-400 transition-colors btn-scale p-1"
                    title="Clear all"
                    aria-label="Clear all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                  <span className="bg-blue-500/15 text-blue-400 px-2 py-0.5 rounded-full font-semibold">
                    {totals.reelViewsCount} reel views
                  </span>
                  <span className="bg-purple-500/15 text-purple-400 px-2 py-0.5 rounded-full font-semibold">
                    {totals.reelStatsCount} reel stats
                  </span>
                  <span className="bg-green-500/15 text-green-400 px-2 py-0.5 rounded-full font-semibold">
                    {totals.photosCount} photos
                  </span>
                </div>
              </div>
              {[...posts].reverse().map((post, ri) => (
                <PostCard
                  key={post.id}
                  post={post}
                  index={posts.length - 1 - ri}
                  onDelete={() => deletePost(post.id)}
                  isRecent={ri === 0}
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
    </div>
  );
}
