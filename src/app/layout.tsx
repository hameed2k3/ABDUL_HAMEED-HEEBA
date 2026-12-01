import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { invitation } from "@/config/invitation";
import "./globals.css";
import "./envelope.css";

const englishFont = localFont({
  src: "../fonts/ovo.woff2",
  variable: "--font-english",
  weight: "400",
  display: "swap",
});
const namesFont = localFont({
  src: "../fonts/imperial-script.woff",
  variable: "--font-names",
  weight: "400",
  display: "swap",
});
const arabicFont = localFont({
  src: "../../public/assets/fonts/Amiri-Regular.ttf",
  variable: "--font-arabic",
  weight: "400",
  display: "swap",
});
const envelopeFont = localFont({
  src: "../fonts/cinzel.woff2",
  variable: "--font-envelope",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  ),
  title: invitation.title,
  description: "You are warmly invited.",
  openGraph: {
    title: invitation.title,
    description: "You are warmly invited.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: invitation.title,
    description: "You are warmly invited.",
  },
  icons: { icon: "/icon.svg" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#390b17",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${englishFont.variable} ${namesFont.variable} ${arabicFont.variable} ${envelopeFont.variable}`}
    >
      <body className="t-body">{children}</body>
    </html>
  );
}
