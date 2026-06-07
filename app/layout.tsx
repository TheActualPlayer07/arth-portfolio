import type { Metadata } from "next";
import "./globals.css";
import profile from "@/data/profile.json";

export const metadata: Metadata = {
  title: `${profile.name} — Portfolio`,
  description: `${profile.title}. ${profile.tagline} AI-powered career profile.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="noise">
      <body className="grid-bg">{children}</body>
    </html>
  );
}
