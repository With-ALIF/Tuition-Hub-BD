import React from "react";
import "../index.css";
import AppProviders from "../components/AppProviders";
export const metadata = {
    metadataBase: new URL("https://tutorflowbd.vercel.app"),
    title: "Tuition BD - Student Management System",
    description: "A comprehensive student management system for tutors to track attendance, fees, and more.",
    keywords: ["Tuition BD", "Tuition Hub", "Tuition Management", "Student Attendance", "Fees Management"],
    authors: [{ name: "Tuition BD" }],
    manifest: "/manifest.json",
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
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
        url: "https://tutorflowbd.vercel.app/",
        siteName: "Tuition BD",
        title: "Tuition BD - Smart Tuition Management",
        description: "Manage your students, track attendance, and monitor tuition fees easily with Tuition BD.",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "Tuition BD - Smart Tuition Management",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Tuition BD - Smart Tuition Management",
        description: "Manage your students, track attendance, and monitor tuition fees easily with Tuition BD.",
        images: ["/og-image.png"],
    },
};
export const viewport = {
    themeColor: "#4f46e5",
};
export default function RootLayout({ children, }) {
    return (<html lang="en" suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>);
}
