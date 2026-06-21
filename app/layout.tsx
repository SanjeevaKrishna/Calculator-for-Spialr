import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Insta Analytics — Track Celebrity Post Stats",
  description: "Calculate total likes, comments, reposts, shares and views across all Instagram posts for any celebrity or creator.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
