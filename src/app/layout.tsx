import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nexrankagency.com"),
  title: {
    default: "NexRank | Premium Digital Marketing Agency",
    template: "%s | NexRank",
  },
  description:
    "NexRank is a full-service digital growth agency helping brands scale with SEO, paid media, social, and high-performance websites.",
  openGraph: {
    title: "NexRank | Premium Digital Marketing Agency",
    description: "Data-led digital growth services for ambitious brands.",
    url: "https://nexrankagency.com",
    siteName: "NexRank",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-default.svg", width: 1200, height: 630, alt: "NexRank Digital Agency" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NexRank | Premium Digital Marketing Agency",
    description: "Data-led digital growth services for ambitious brands.",
    images: ["/og-default.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NexRank",
    url: "https://nexrankagency.com",
    logo: "https://nexrankagency.com/logo.png",
    sameAs: ["https://www.linkedin.com", "https://www.instagram.com"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+923000000000",
      contactType: "sales",
      email: "hello@nexrankagency.com",
    },
  };

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
