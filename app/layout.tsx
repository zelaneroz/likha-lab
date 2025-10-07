import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { Geist, Geist_Mono, Google_Sans_Code, Cardo } from "next/font/google";
import "./globals.css";

// Google Sans Code
const googleSansCode = Google_Sans_Code({
  variable: "--font-google-sans-code",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

// Geist (for system-like sans)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Cardo (serif for headings / quotes)
const cardo = Cardo({
  variable: "--font-cardo",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Likha Labs",
  description: "Empowering Rural Innovation. One Maker at a Time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${googleSansCode.variable} ${cardo.variable} antialiased`}
        style={{ fontFamily: "var(--font-google-sans-code), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
