import type { Metadata, Viewport } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import { PERSON_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { themeInitScript } from "@/lib/theme";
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

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0f" },
  ],
};

// WebSite.name is what Google shows as the site name in results.
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: NAME,
      alternateName: ["Muhammad Ahmad", "ahmadmamoon.dev"],
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
    person,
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
      // The init script sets data-theme before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <JsonLd data={siteSchema} />
      </body>
    </html>
  );
}
