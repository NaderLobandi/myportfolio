import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Analytics } from "@vercel/analytics/next";
import PageViewTracker from "@/components/PageViewTracker";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import ChatAssistant from "@/components/ChatAssistantLazy";
import RevealObserver from "@/components/RevealObserver";
import { latestMilestones } from "@/lib/milestones";
import content from "../../data/content.json";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Only used for a few small labels — not worth a render-blocking preload.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const BASE_URL = "https://naderlobandi.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Nader Lobandi — Computer Science PhD Researcher, University of Denver",
    template: "%s | Nader Lobandi",
  },
  description:
    "Nader Lobandi is a Computer Science PhD researcher at the University of Denver specializing in computer vision, multimodal models, and embodied AI. 4+ years industry experience, 4 peer-reviewed publications and 3 arXiv preprints.",
  keywords: [
    "Nader Lobandi",
    "naderlobandi",
    "nalo",
    "nalo996",
    "ML Engineer",
    "Machine Learning Engineer",
    "PhD Researcher",
    "University of Denver",
    "deep learning",
    "computer vision",
    "data scientist",
    "AI researcher",
    "LLM",
    "foundation models",
  ],
  authors: [{ name: "Nader Lobandi", url: BASE_URL }],
  creator: "Nader Lobandi",
  publisher: "Nader Lobandi",

  alternates: {
    canonical: BASE_URL,
  },

  openGraph: {
    type: "profile",
    firstName: "Nader",
    lastName: "Lobandi",
    username: "naderlobandi",
    url: BASE_URL,
    siteName: "Nader Lobandi",
    title: "Nader Lobandi — Computer Science PhD Researcher, University of Denver",
    description:
      "Nader Lobandi is a Computer Science PhD researcher at the University of Denver specializing in computer vision, multimodal models, and embodied AI.",
    images: [
      {
        url: "/nader-lobandi.jpg",
        width: 400,
        height: 400,
        alt: "Nader Lobandi",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@naderlobandi",
    creator: "@naderlobandi",
    title: "Nader Lobandi — Computer Science PhD Researcher, University of Denver",
    description:
      "Nader Lobandi is a Computer Science PhD researcher at the University of Denver specializing in computer vision, multimodal models, and embodied AI.",
    images: ["/nader-lobandi.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "google8e3d9c5a9359323a",
  },
};

// @graph links Person, WebSite, and ProfilePage so Google understands
// this domain is Nader Lobandi's authoritative profile page.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#person`,
      name: "Nader Lobandi",
      alternateName: ["naderlobandi", "nalo", "nalo996"],
      url: BASE_URL,
      image: {
        "@type": "ImageObject",
        "@id": `${BASE_URL}/#photo`,
        url: `${BASE_URL}/nader-lobandi.jpg`,
        contentUrl: `${BASE_URL}/nader-lobandi.jpg`,
        caption: "Nader Lobandi",
      },
      jobTitle: "Computer Science PhD Researcher",
      description:
        "Nader Lobandi is a Computer Science PhD researcher at the University of Denver specializing in computer vision, multimodal models, and embodied AI. Author of 4 peer-reviewed publications and 3 arXiv preprints.",
      hasOccupation: [
        { "@type": "Occupation", name: "Machine Learning Engineer" },
        { "@type": "Occupation", name: "PhD Researcher" },
      ],
      worksFor: {
        "@type": "EducationalOrganization",
        name: "University of Denver",
        url: "https://www.du.edu",
        department: {
          "@type": "Organization",
          name: "Ritchie School of Engineering & Computer Science",
        },
      },
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "Northeastern University",
          department: {
            "@type": "Organization",
            name: "Khoury College of Computer Sciences",
          },
        },
        {
          "@type": "EducationalOrganization",
          name: "Sharif University of Technology",
        },
      ],
      // Same list the footer links to, so the schema and the visible page agree.
      sameAs: content.profiles.map((p) => p.url),
      email: "naderlobandi11@gmail.com",
      knowsAbout: [
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "Large Language Models",
        "Foundation Models",
        "PhD Research",
        "Data Science",
        "Python",
        "PyTorch",
        "TensorFlow",
        "Multimodal AI",
        "Embodied AI",
        "CUDA Programming",
        "GPU Computing",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Nader Lobandi",
      description:
        "Personal portfolio and research site of Nader Lobandi, Computer Science PhD Researcher, University of Denver.",
      publisher: { "@id": `${BASE_URL}/#person` },
      inLanguage: "en-US",
      image: {
        "@type": "ImageObject",
        url: `${BASE_URL}/website_logo.png`,
        width: 778,
        height: 778,
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${BASE_URL}/#profilepage`,
      url: BASE_URL,
      name: "Nader Lobandi — Computer Science PhD Researcher, University of Denver",
      description:
        "Nader Lobandi is a Computer Science PhD researcher at the University of Denver specializing in computer vision, multimodal models, and embodied AI. 4 peer-reviewed publications and 3 arXiv preprints.",
      isPartOf: { "@id": `${BASE_URL}/#website` },
      about: { "@id": `${BASE_URL}/#person` },
      mainEntity: { "@id": `${BASE_URL}/#person` },
      dateCreated: "2025-08-01T00:00:00Z",
      dateModified: new Date().toISOString(),
      inLanguage: "en-US",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Nader Lobandi",
            item: BASE_URL,
          },
        ],
      },
    },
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface">
        <ThemeProvider>
          {/* Read here, in a server component, so content.json never reaches
              the browser bundle just for three headlines. */}
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Navbar previews={latestMilestones(3)} />
          {children}
          <RevealObserver />
          <PageViewTracker />
          <Footer />
          <ChatAssistant />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
