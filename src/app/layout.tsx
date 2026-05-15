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
  title: "StallHub — Connect Apartments & Villas with Vendors in Bangalore",
  description:
    "StallHub connects apartments & villas communities in Bangalore with verified food stalls, home bakers, boutiques, and vendors for festivals and events.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  keywords: [
    "apartment events bangalore",
    "bangalore vendors",
    "food stalls",
    "community festivals",
    "diwali mela",
    "villa events bangalore",
    "food festival bangalore",
  ],
  openGraph: {
    title: "StallHub — Apartments & Villas Meet the Best Vendors",
    description:
      "Find verified food stalls, home bakers & vendors for your apartment or villa event. Apartments & villas communities in Bangalore.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
