import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DoomScroll Blocker — Gamified Social Media Time Limits",
  description: "Block social media after time limits and earn real rewards for touching grass. Turn digital wellness into a game you actually win.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="96dfe427-6d15-4c99-b8ab-602e55761ae0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
