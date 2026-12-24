import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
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

const NAME = "Ahmad Mamoon";
const TITLE = `${NAME} | Senior Software Engineer`;
const DESCRIPTION =
  "Ahmad Mamoon is a senior software engineer (backend, data and AI) building production APIs, event-driven workers, data pipelines, RAG pipelines and AI agents, shipped end to end on AWS and Kubernetes.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${NAME}` },
  description: DESCRIPTION,
  applicationName: NAME,
  keywords: [
    "Ahmad Mamoon",
    "Ahmad Mamoon software engineer",
    "Senior Software Engineer",
    "AI Systems",
    "Distributed Systems",
    "RAG",
    "AI Agents",
    "Data Engineering",
    "Backend Engineer",
    "Python",
    "Node.js",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
    siteName: NAME,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: NAME,
  alternateName: ["Muhammad Ahmad"],
  url: SITE_URL,
  image: `${SITE_URL}/portrait.jpg`,
  email: "mailto:its.ahmad.se@gmail.com",
  jobTitle: "Senior Software Engineer",
  worksFor: { "@type": "Organization", name: "Algotix.ai" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Virtual University of Pakistan" },
  ],
  knowsAbout: [
    "Backend engineering",
    "Distributed systems",
    "Data pipelines",
    "RAG pipelines",
    "AI agents",
    "AWS",
    "Kubernetes",
  ],
  sameAs: [
    "https://github.com/Ahmad-code077",
    "https://www.linkedin.com/in/ahmad-mamoon077/",
    "https://leetcode.com/u/Ahmad-code077/",
  ],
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
      <body className="min-h-full flex flex-col">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
