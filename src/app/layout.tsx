import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sundar Compliance | Box — India's Modern Compliance Platform",
  description:
    "20+ years of Indian compliance expertise delivered digitally. GST, Income Tax, Company Registration — all in one box. Trusted by 500+ businesses.",
  keywords: [
    "GST filing India",
    "compliance platform",
    "chartered accountant online",
    "income tax filing",
    "company registration India",
    "santhoshbox",
  ],
  openGraph: {
    title: "Sundar Compliance | Box",
    description:
      "India's modern compliance platform. Compliance. In a Box.",
    url: "https://santhoshbox.in",
    siteName: "Sundar Compliance Box",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
