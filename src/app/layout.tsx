import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";
import { ScrollProgress } from "@/components/ScrollProgress";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: `${PROFILE.name} — ${PROFILE.role}`,
  description:
    "Cybersecurity Engineer specializing in Penetration Testing, Vulnerability Research, Web Application Security, and EDR Detection Engineering.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: PROFILE.siteUrl,
    siteName: PROFILE.name,
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Penetration Testing · Vulnerability Research · Network Security · Wazuh EDR.",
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
      "Penetration Testing · Vulnerability Research · Network Security · Wazuh EDR.",
    images: [PROFILE.portraitPath],
  },
};

export const viewport: Viewport = {
  themeColor: "#07090c",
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
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#07090c] text-slate-200 antialiased">
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
