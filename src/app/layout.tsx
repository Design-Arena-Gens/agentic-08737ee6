import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentic AI Caller | Autonomous Sales & Payments Platform",
  description:
    "Deploy an AI-powered calling agent that books meetings, closes deals, and handles payments for any business vertical.",
  keywords: [
    "AI caller",
    "voice agent",
    "autonomous sales",
    "payment automation",
    "contact center AI",
  ],
  openGraph: {
    title: "Agentic AI Caller",
    description:
      "Launch an AI calling agent that sells, schedules, and processes payments across industries.",
    url: "https://agentic-08737ee6.vercel.app",
    siteName: "Agentic AI Caller",
    images: [
      {
        url: "https://agentic-08737ee6.vercel.app/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Agentic AI Caller dashboard preview",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
