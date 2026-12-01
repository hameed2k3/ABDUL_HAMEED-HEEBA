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
  title: `${invitation.couple.first} & ${invitation.couple.second} | ${invitation.title}`,
  description: `Join ${invitation.couple.first} and ${invitation.couple.second} for their Reception, Nikah and Walima on ${invitation.fullDate} in ${invitation.hometown}. View the celebration schedule and venue maps.`,
  openGraph: {
    title: `${invitation.couple.first} & ${invitation.couple.second}`,
    description:
      "You are warmly invited to celebrate the Nikah of Abdul Hameed and Heeba.",
    type: "website",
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
