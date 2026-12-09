import { localBusinessSchema } from '@/lib/schema';
import type { Metadata } from "next";
import { Raleway, Oxygen } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Clarity from "@/components/Clarity";
import MetaPixel from "@/components/MetaPixel";
import TelClickTracker from "@/components/TelClickTracker";
import FirstTouchCapture from "@/components/FirstTouchCapture";

import { CfEntityRollout } from "../components/CfEntityRollout";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const oxygen = Oxygen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Back & Body Chiro | Shelby Township Chiropractor",
    template: "%s | Back & Body Chiro",
  },
  description:
    "Chiropractor in Shelby Township, MI: spinal decompression and chiropractic care with Dr. Brad. No contracts. $67 New Patient Visit. Call (586) 207-1624.",
  metadataBase: new URL("https://backandbodydoc.com"),
  alternates: {
    canonical: "https://backandbodydoc.com/",
  },
  openGraph: {
    title: "Back and Body Chiropractic Center | Shelby Township Chiropractor",
    description:
      "Chiropractor in Shelby Township, MI: spinal decompression and chiropractic care with Dr. Brad. No contracts. $67 New Patient Visit. Call (586) 207-1624.",
    url: "https://backandbodydoc.com/",
    siteName: "Back and Body Chiropractic Center",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero-clinic.webp",
        width: 1200,
        height: 630,
        alt: "Back and Body Chiropractic Center in Shelby Township, MI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Back and Body Chiropractic Center | Shelby Township Chiropractor",
    description:
      "Chiropractor in Shelby Township, MI: spinal decompression and chiropractic care with Dr. Brad. No contracts. $67 New Patient Visit. Call (586) 207-1624.",
    images: ["/images/hero-clinic.webp"],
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
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    other: {
      "msvalidate.01": "A6F217ED0AC5FB964B9FA5F800FEF19E",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* 0268c: shared 90-day first touch (referrer, landing URL, utm_*, click ids) for lead-source tracking */}
        <script src="https://hooks.chiroflow.ai/lp/ft.js" defer></script>
        <link rel="preload" as="image" href="/images/hero-clinic.webp" fetchPriority="high" />
      </head>
      <body className={`${raleway.variable} ${oxygen.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }} />
        <GoogleAnalytics />
        <Clarity />
        <MetaPixel />
        {/* Grain overlay */}
        <div className="grain">
          <svg width="100%" height="100%">
            <filter id="grain-filter">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#grain-filter)" />
          </svg>
        </div>

        <Navigation />
        <main>{children}</main>
        <Footer />
        <TelClickTracker />
        <FirstTouchCapture />
              <CfEntityRollout />
      </body>
    </html>
  );
}
