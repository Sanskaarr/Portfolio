import type { Metadata } from "next";
import { Geist, Unbounded } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Unbounded({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://sanskaarrr.vercel.app";
const TITLE = "Sanskar Jain — AI Product Engineer";
const DESCRIPTION =
  "I turn business problems into deployed software: architecture, AI-assisted building, API integration, testing and launch.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Sanskar Jain",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
