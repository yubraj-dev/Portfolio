import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const ppMori = localFont({
  src: [
    {
      path: "../fonts/pp-mori/PPMori-Extralight.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../fonts/pp-mori/PPMori-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/pp-mori/PPMori-Semibold.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/pp-mori/PPMori-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/pp-mori/PPMori-SemiboldItalic.otf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../fonts/pp-mori/PPMori-Black.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-pp-mori",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolioData.personal.fullName} — ${portfolioData.personal.role}`,
  description: portfolioData.personal.focus,
  authors: [{ name: portfolioData.personal.fullName }],
  icons: {
    icon: [{ url: "/icon.webp", type: "image/webp" }],
    shortcut: "/icon.webp",
    apple: "/icon.webp",
  },
  openGraph: {
    title: `${portfolioData.personal.fullName} — ${portfolioData.personal.role}`,
    description: portfolioData.personal.focus,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={ppMori.variable}>
      <body className="bg-neutral text-on-surface font-sans min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
