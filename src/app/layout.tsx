import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import ReferralTracker from "@/components/ReferralTracker";

export const metadata: Metadata = {
  title: {
    default: "Nimu Apparels | Dark Avant-Garde Streetwear — Nairobi, Kenya",
    template: "%s | Nimu Apparels",
  },
  description:
    "Nimu Apparels — dark avant-garde minimal streetwear from Nairobi, Kenya. Oversized fits, limited drops, handcrafted pieces. Shop now. Delivery in 24hrs within Nairobi, 3 days across Kenya.",
  keywords: [
    "streetwear Kenya",
    "Nairobi fashion",
    "oversized fits Kenya",
    "dark aesthetic clothing",
    "limited drop streetwear",
    "Nimu Apparels",
    "avant-garde fashion Nairobi",
    "buy streetwear Kenya",
    "handcrafted clothing Nairobi",
    "minimal streetwear",
  ],
  authors: [{ name: "Nimu Apparels", url: "https://nimu-apparels-store.vercel.app" }],
  creator: "Nimu Apparels",
  publisher: "Nimu Apparels",
  metadataBase: new URL("https://nimu-apparels-store.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://nimu-apparels-store.vercel.app",
    siteName: "Nimu Apparels",
    title: "Nimu Apparels | Dark Avant-Garde Streetwear — Nairobi, Kenya",
    description:
      "Oversized fits. Distinct presence. Limited drops. Handcrafted in Nairobi. Delivered in 24hrs within Nairobi, 3 days across Kenya.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nimu Apparels — Dark Avant-Garde Streetwear",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nimu Apparels | Dark Avant-Garde Streetwear",
    description: "Handcrafted streetwear from Nairobi. Limited drops. Fast delivery across Kenya.",
    images: ["/og-image.jpg"],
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
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} antialiased selection:bg-white selection:text-black flex flex-col min-h-screen`}>
        <AnalyticsTracker />
        <ReferralTracker />
        <CartDrawer />
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
