import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: `${PROFILE.name} — ${PROFILE.role}`,
  description:
    "Cybersecurity Engineer specializing in Web Application Penetration Testing, Vulnerability Research, Wazuh EDR, and Network Security.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: PROFILE.siteUrl,
    siteName: PROFILE.name,
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Penetration Testing · Vulnerability Research · Wazuh EDR · Network Security.",
    images: [
      {
        url: PROFILE.portraitPath,
        alt: `${PROFILE.name} — ${PROFILE.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Penetration Testing · Vulnerability Research · Wazuh EDR · Network Security.",
    images: [PROFILE.portraitPath],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
