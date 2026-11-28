import React from "react";
import "../index.css";
import AppProviders from "../components/AppProviders";

const SITE_URL = "https://tuition.mnr.bd";
const SITE_TITLE = "Tuition BD";
const SITE_DESCRIPTION =
  "Tuition Hub (Tuition BD) is a simple tuition management app for tutors and tuition centers in Bangladesh. Manage your students, take daily attendance, track monthly fees and due payments, organize your class routine, get Telegram notifications, and download attendance reports.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Tuition BD",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Tuition BD",
  keywords: [
    "abdullah al khalid alif",
    "abdullah ali khalid",
    "tuition mnr",
    "tuition mnr bd",
    "tuition app",
    "tuition.mnr.bd",
    "Tuition BD",
    "Tuition Hub",
    "Tuition management software",
    "Tuition management system",
    "Tuition center management app",
    "Tutor management software",
    "Private tutor management app",
    "Student management system for tutors",
    "Student attendance tracking app",
    "Online attendance tracker for tutors",
    "Tuition fee management software",
    "Tuition fee tracking app",
    "Tuition fee due reminder",
    "Class routine management app",
    "Student attendance report",
    "Student payment history tracker",
    "Telegram notification for tutors",
    "Tuition management app Bangladesh",
    "Tutor software Bangladesh",
    "টিউশন ম্যানেজমেন্ট সফটওয়্যার",
    "শিক্ষকদের জন্য হাজিরা অ্যাপ",
    "টিউশন ফি হিসাব অ্যাপ",
  ],
  authors: [{ name: "Abdullah Al Khalid Alif", url: SITE_URL }],
  creator: "Abdullah Al Khalid Alif",
  publisher: "Tuition BD",
  category: "Education",
  alternates: {
    canonical: SITE_URL,
  },
  verification: {
    google: "pVO8vvh7_B-CIOOLZRUUv_edDvOtqmzuzwQfylthWfg",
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
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Tuition BD",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    url: SITE_URL,
    siteName: "Tuition BD",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tuition BD - Smart Tuition Management Software in Bangladesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#4f46e5",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Tuition BD",
  alternateName: ["Tuition Hub", "Tuition MNR BD", "tuition.mnr.bd"],
  url: SITE_URL,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web, Android, iOS",
  description: SITE_DESCRIPTION,
  author: {
    "@type": "Person",
    name: "Abdullah Al Khalid Alif",
    alternateName: "Abdullah Ali Khalid",
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "BDT",
  },
  inLanguage: ["en", "bn"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
