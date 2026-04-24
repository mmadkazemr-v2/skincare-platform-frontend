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
        icon: "/icons/icon-192.png",
        apple: "/icons/apple-touch-icon.png",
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
    themeColor: "#ffffff",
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
        <body className="min-h-screen bg-white text-gray-900 antialiased">

        {/* Mobile-centered container */}
        <Providers>
            <main className="w-full max-w-md mx-auto px-4">
                {children}
            </main>
        </Providers>

        {/* Register Service Worker for PWA */}
        <script
            dangerouslySetInnerHTML={{
                __html: `
              if ("serviceWorker" in navigator) {
                window.addEventListener("load", () => {
                  navigator.serviceWorker
                    .register("/sw.js")
                    .catch(err => console.log("SW registration failed:", err));
                });
              }
            `,
            }}
        />
        </body>
        </html>
    );
}