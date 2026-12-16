import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carouso - Create Beautiful Carousels",
  description: "Create stunning carousels for Instagram, TikTok, LinkedIn, and more",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
