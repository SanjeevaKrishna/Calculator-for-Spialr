export type PostType = "reel_views" | "reel_stats" | "photo";

export interface Post {
  id: string;
  type: PostType;
  views: number;
  likes: number;
  comments: number;
  reposts: number;
  shares: number;
  label?: string;
}

export interface FormState {
  type: PostType;
  views: string;
  likes: string;
  comments: string;
  reposts: string;
  shares: string;
  label: string;
  mults: Record<string, number>;
}

export interface Totals {
  reelViews: number;
  reelLikes: number;
  photoLikes: number;
  combinedComments: number;
  combinedReposts: number;
  combinedShares: number;
  reelViewsCount: number;
  reelStatsCount: number;
  photosCount: number;
}
