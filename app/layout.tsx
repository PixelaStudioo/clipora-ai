import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Clipora AI — Smart Video Clipper", description: "Turn long videos into short-form clips with AI." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id"><body>{children}</body></html>;
}