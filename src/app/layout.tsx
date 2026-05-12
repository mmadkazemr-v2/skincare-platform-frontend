import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "./providers";

// -------------------------------
//  Metadata (allowed fields only)
// -------------------------------
export const metadata: Metadata = {
    title: "SkinCare Platform",
    description: "AI-assisted skin care management platform",
    applicationName: "SkinCare",
    manifest: "/manifest.json",
    icons: {
        icon: [
            { url: "/icons/logo.png", type: "image/png", sizes: "1024x1024" },
            { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
            { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
        apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
};

// ----------------------------------------------------------
//  Viewport (all the PWA / mobile meta MUST be here now)
// ----------------------------------------------------------
export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: "cover",
    themeColor: "#4CAF93",
};

// -------------------------------
//  Root Layout
// -------------------------------
export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fa" dir="rtl">
        <body className="min-h-screen bg-neutral-50 font-sans text-neutral-900 antialiased">
        <Providers>{children}</Providers>
        </body>
        </html>
    );
}
