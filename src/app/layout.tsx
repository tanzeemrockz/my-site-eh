import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://tanzeem.xyz"),
  title: {
    default: "Mohamed Tanzeem I | CyberSlayerCorpz | tanzeem.xyz",
    template: "%s | Mohamed Tanzeem I | CyberSlayerCorpz",
  },
  description:
    "Personal website and indie engineering studio of Mohamed Tanzeem I (CyberSlayerCorpz). High performance software, AI systems, interactive 3D, and low-spec optimization.",
  keywords: [
    "Mohamed Tanzeem I",
    "CyberSlayerCorpz",
    "tanzeem.xyz",
    "Web Development Chennai",
    "Next.js Developer India",
    "AI Systems",
    "Interactive 3D",
    "WhatsApp Ordering Websites",
    "Indie Software Studio",
  ],
  authors: [{ name: "Mohamed Tanzeem I", url: "https://tanzeem.xyz" }],
  creator: "Mohamed Tanzeem I",
  publisher: "CyberSlayerCorpz",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://tanzeem.xyz",
    siteName: "CyberSlayerCorpz | tanzeem.xyz",
    title: "Mohamed Tanzeem I | CyberSlayerCorpz",
    description:
      "Independent Software Studio building sub-second webpages, digital products, AI systems, and direct WhatsApp inquiry systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Tanzeem I | CyberSlayerCorpz",
    description:
      "Independent Software Studio building sub-second webpages, digital products, AI systems, and direct WhatsApp inquiry systems.",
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
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://tanzeem.xyz/#person",
      name: "Mohamed Tanzeem I",
      url: "https://tanzeem.xyz",
      email: "me@tanzeem.xyz",
      telephone: "+91 76672 71516",
      jobTitle: "Founder & Software Engineer",
      worksFor: {
        "@id": "https://tanzeem.xyz/#organization",
      },
      sameAs: [
        "https://github.com/tanzeemrockz",
        "https://www.instagram.com/cyberslayercorpz",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://tanzeem.xyz/#organization",
      name: "CyberSlayerCorpz",
      url: "https://tanzeem.xyz",
      email: "me@tanzeem.xyz",
      telephone: "+91 76672 71516",
      areaServed: ["Chennai", "Tamil Nadu", "India", "Global"],
      founder: {
        "@id": "https://tanzeem.xyz/#person",
      },
      sameAs: [
        "https://github.com/tanzeemrockz",
        "https://www.instagram.com/cyberslayercorpz",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,wght@0,400..700;1,400..700&family=Google+Sans+Flex:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:font-medium focus:rounded-full focus:shadow-xl focus:outline-none"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
