import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://supremetechsystems.com"),
  title: {
    default: "Supreme Tech Systems | Digital Growth Agency",
    template: "%s | Supreme Tech Systems",
  },
  description:
    "Supreme Tech Systems is a full-service digital partner helping brands grow with SEO, paid media, development, and AI solutions.",
  openGraph: {
    title: "Supreme Tech Systems | Digital Growth Agency",
    description: "Data-led marketing, development, and AI services for ambitious brands.",
    url: "https://supremetechsystems.com",
    siteName: "Supreme Tech Systems",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-default.svg", width: 1200, height: 630, alt: "Supreme Tech Systems" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Supreme Tech Systems | Digital Growth Agency",
    description: "Data-led marketing, development, and AI services for ambitious brands.",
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
    name: "Supreme Tech Systems",
    url: "https://supremetechsystems.com",
    logo: "https://supremetechsystems.com/logo.png",
    sameAs: [
      "https://www.linkedin.com",
      "https://www.instagram.com",
      "https://www.facebook.com",
      "https://www.twitter.com",
      "https://www.pinterest.com",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+923000000000",
      contactType: "sales",
      email: "info@supremetechsystems.com",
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
