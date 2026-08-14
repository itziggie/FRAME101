import type { Metadata, Viewport } from "next";
import { Fraunces, Geist } from "next/font/google";
import "./globals.css";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "Frame — Find the right creative for your moment",
    template: "%s · Frame",
  },
  description:
    "A premium marketplace for photographers and videographers in Egypt. Discover portfolios, compare packages in EGP, and request a booking — payments are not collected yet.",
  metadataBase: new URL("https://frame.example"),
  applicationName: "Frame",
  appleWebApp: {
    capable: true,
    title: "Frame",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    siteName: "Frame",
    title: "Frame — Find the right creative for your moment",
    description: "Discover photographers and videographers in Egypt. Portfolios first. Packages in EGP.",
    type: "website",
    locale: "en_EG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frame — Find the right creative for your moment",
    description: "Discover photographers and videographers in Egypt.",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1f3a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-EG">
      <body className={`${sans.variable} ${display.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
