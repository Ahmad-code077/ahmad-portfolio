import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const TITLE = "Muhammad Ahmad | Senior Software Engineer";
const DESCRIPTION =
  "Senior software engineer building AI systems and distributed backends: RAG pipelines, message queues, and real-time platforms that stay fast under load.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Senior Software Engineer",
    "AI Systems",
    "Distributed Systems",
    "RAG",
    "Backend Engineer",
    "Node.js",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Muhammad Ahmad" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yoursite.com",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Muhammad Ahmad",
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
      className={`${inter.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
