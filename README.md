# InstaAnalytics — by Sanju

A mobile-first Next.js app to track Instagram celebrity post stats and calculate totals.

## Features
- Track Views, Likes, Comments, Reposts, Shares per post
- Supports Reels and Photos separately
- K / M / B scale buttons for quick input (e.g. 5.2M likes)
- Running grand totals that update instantly
- Normal calculator tab with K/M/B output scaling
- Dark Instagram-gradient theme, mobile-first layout

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project → Import repo
3. Framework: Next.js (auto-detected)
4. Click Deploy — done!

## File Structure

```
app/
  page.tsx              ← Main page with tab navigation
  layout.tsx            ← Root layout + metadata
  globals.css           ← Dark theme + Instagram gradient styles
  types.ts              ← TypeScript types
  utils.ts              ← Format helpers (K/M/B)
  components/
    AnalyticsTracker.tsx  ← Main analytics tab
    AddPostForm.tsx       ← Post input form
    PostCard.tsx          ← Individual post display
    TotalCard.tsx         ← Running total card
    FieldInput.tsx        ← Number field + KMB toggle
    KmbToggle.tsx         ← 1 / K / M / B buttons
    Calculator.tsx        ← Full calculator with scale output
```
