import type { Metadata, Viewport } from "next";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import ScrollProgress from "@/components/ScrollProgress";
import { SITE, absoluteUrl } from "@/lib/site";
import profile from "@/data/profile.json";
import socials from "@/data/socials.json";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0e12" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${profile.name}`,
  },
  description: SITE.description,
  applicationName: `${profile.name} Portfolio`,
  keywords: [
    "Ngwa Frank Neba",
    "Ngwa Frank",
    "Full Stack Developer Cameroon",
    "Backend Engineer Cameroon",
    "Django Developer Cameroon",
    "AI Engineer Cameroon",
    "Software Engineer Bamenda",
    "NAHPI University of Bamenda",
    "Nebcode",
    "KASH Marketplace",
    "DIGETECH",
    "React Native Developer",
    "Next.js Developer",
    "DevOps Engineer Cameroon",
  ],
  authors: [{ name: profile.name, url: SITE.url }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE.url,
    title: SITE.title,
    description: SITE.description,
    siteName: profile.name,
    locale: SITE.locale,
    images: [
      {
        url: absoluteUrl(SITE.ogImage),
        width: 1200,
        height: 630,
        type: "image/png",
        alt: SITE.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [absoluteUrl(SITE.ogImage)],
    creator: SITE.twitterHandle,
  },
  alternates: {
    canonical: SITE.url,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE.url}/#person`,
        name: profile.name,
        alternateName: profile.shortName,
        url: SITE.url,
        jobTitle: profile.role,
        description: profile.summary,
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bamenda",
          addressCountry: "CM",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "National Higher Polytechnic Institute (NAHPI), University of Bamenda",
        },
        knowsAbout: [
          "Django",
          "Python",
          "Django REST Framework",
          "Next.js",
          "React",
          "React Native",
          "TypeScript",
          "PostgreSQL",
          "Redis",
          "Docker",
          "Linux",
          "Machine Learning",
          "Retrieval-Augmented Generation (RAG)",
          "Natural Language Processing",
        ],
        sameAs: socials
          .filter((s) => s.url.startsWith("http"))
          .map((s) => s.url),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: `${profile.name} | Portfolio`,
        description: SITE.description,
        publisher: { "@id": `${SITE.url}/#person` },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ScrollProgress />
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
          <ChatbotWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
