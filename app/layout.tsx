import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FloatingChatbot from "@/components/FloatingChatbot";
import { getSiteUrl } from "@/lib/siteConfig";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Prashanth | Computer Science & IoT Engineer",
    template: "%s | Prashanth",
  },
  description:
    "Engineering portfolio of Prashanth, Computer Science & IoT Engineer specializing in connected systems, cloud telemetry, machine learning, and software development.",
  keywords: [
    "Prashanth",
    "IoT Engineer",
    "Computer Science Engineering",
    "Embedded Systems",
    "ESP8266",
    "Arduino",
    "Cloud Telemetry",
    "Machine Learning",
    "RAG Chatbot",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Prashanth" }],
  creator: "Prashanth",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Prashanth Engineering Portfolio",
    title: "Prashanth | Computer Science & IoT Engineer",
    description:
      "Building at the intersection of embedded hardware, cloud telemetry, machine learning, and intelligent software.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prashanth | Computer Science & IoT Engineer",
    description:
      "Engineering portfolio of Prashanth — IoT, Embedded Systems, Cloud Telemetry, and Applied AI/ML.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#050505] text-white">
        {children}
        <FloatingChatbot />
      </body>
    </html>
  );
}
