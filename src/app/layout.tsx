import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AdFusion India — Where Ideas Climb",
  description: "A full-service creative advertising agency. Social Media, Campaigns & Strategy — all under one roof.",
  keywords: "advertising agency, social media, campaigns, AdFusion India, creative agency",
  openGraph: {
    title: "AdFusion India — Where Ideas Climb",
    description: "A full-service creative advertising agency.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
