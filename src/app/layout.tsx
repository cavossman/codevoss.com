import { Archivo } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { siteSchema } from "@/lib/schema";
import { Metadata } from "next/types";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(`https://codevoss.com`),
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    siteName: "CodeVoss",
    locale: "en_US",
    url: "./",
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: "CodeVoss: From concept to code, and the years after launch",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`min-h-screen bg-dark text-white antialiased ${archivo.className}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <JsonLd data={siteSchema} />
      </body>
      <GoogleAnalytics gaId="G-68PG63X3CD" />
    </html>
  );
}
