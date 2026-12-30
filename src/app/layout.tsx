import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { profile } from "@/data/content";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

// Modern geometric sans for the name, headings and small labels
const display = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

// Clean sans for body copy and buttons
const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.firstName} ${profile.lastName} | ${profile.headline}`,
  description: profile.shortBio,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} antialiased`}
    >
      <body className="min-h-full">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-fg"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
