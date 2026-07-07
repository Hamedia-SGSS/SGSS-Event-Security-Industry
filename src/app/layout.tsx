import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Secure Guard Security Services || Event Security",
  description:
    "Professional event security officers, access control, and crowd monitoring designed to keep guests, staff, vendors, and event operations safe from start to finish.",
  keywords: [
    "event security",
    "concert security",
    "festival security",
    "crowd management",
    "access control",
    "VIP protection",
    "secure guard",
    "corporate event security",
    "private event security",
  ],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/Favicon.png",
  },
  openGraph: {
    title: "Secure Guard Security Services || Event Security",
    description:
      "Professional event security officers, access control, and crowd monitoring designed to keep guests, staff, vendors, and event operations safe from start to finish.",
    type: "website",
  },
};

import { ScrollToTop } from "@/components/ScrollToTop";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
