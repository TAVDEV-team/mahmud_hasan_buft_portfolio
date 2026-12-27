import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--f-serif" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-sans" });

const BASE_URL = "https://www.mahmud-hasan-bhuiyan.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Md Mahmud Hasan Bhuiyan | Apparel Merchandising",
    template: "%s | Md Mahmud Hasan Bhuiyan",
  },
  description:
    "Portfolio of Md Mahmud Hasan Bhuiyan, an Apparel Merchandising & Management student at BUFT with experience in factory fieldwork, product development, merchandising and entrepreneurial ventures.",
  keywords: [
    "Md Mahmud Hasan Bhuiyan",
    "Mahmud Hasan",
    "Apparel Merchandising",
    "Apparel Merchandising BUFT",
    "Textile Merchandising",
    "Sourcing and Merchandising",
    "Product Development",
    "BUFT",
  ],
  authors: [{ name: "Md Mahmud Hasan Bhuiyan", url: BASE_URL }],
  creator: "Md Mahmud Hasan Bhuiyan",
  publisher: "Md Mahmud Hasan Bhuiyan",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Md Mahmud Hasan Bhuiyan",
    title: "Md Mahmud Hasan Bhuiyan | Apparel Merchandising",
    description:
      "Apparel Merchandising & Management portfolio covering factory fieldwork, product development, leadership and entrepreneurial experience.",
    images: [
      {
        url: "/img/hero.jpeg",
        alt: "Md Mahmud Hasan Bhuiyan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Mahmud Hasan Bhuiyan | Apparel Merchandising",
    description:
      "Apparel Merchandising & Management portfolio covering factory fieldwork, product development, leadership and entrepreneurial experience.",
    images: ["/img/hero.jpeg"],
  },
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
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Md Mahmud Hasan Bhuiyan",
  url: BASE_URL,
  image: `${BASE_URL}/img/hero.jpeg`,
  jobTitle: "Apparel Merchandising & Management Student",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "BGMEA University of Fashion & Technology",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  sameAs: [
    "https://www.linkedin.com/in/mahmud-hasan-746901454/",
  ],
  knowsAbout: [
    "Apparel Merchandising",
    "Textile Sourcing",
    "Product Development",
    "Garment Production",
    "Quality Control",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Md Mahmud Hasan Bhuiyan",
  url: BASE_URL,
  inLanguage: "en",
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]),
          }}
        />
        {children}
      </body>
    </html>
  );
}
