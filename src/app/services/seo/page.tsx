import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export const metadata: Metadata = {
  title: "SEO Services",
  description: "Technical SEO and content strategy services by Supreme Tech Systems.",
};

export default function SEOPage() {
  return (
    <ServicePageTemplate
      serviceSlug="seo"
      title="SEO Services"
      description="Drive long-term organic growth with technical audits, content strategy, and authority building."
      bullets={["Technical SEO", "Content clusters", "On-page optimization", "Link acquisition roadmap"]}
      imageUrl="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop"
      process={[
        "Technical crawl, indexing diagnostics, and baseline ranking analysis",
        "Topical authority mapping and content opportunity prioritization",
        "On-page improvements, internal linking, and schema implementation",
        "Monthly performance reporting and iterative optimization",
      ]}
      faqs={[
        { q: "Do you handle technical SEO?", a: "Yes, we fix crawlability, indexing, speed, and structured data issues." },
        { q: "Will you write content too?", a: "Yes, we deliver briefs and can support full content production workflows." },
        { q: "How do you track ROI?", a: "We report rankings, qualified traffic, conversions, and attributed pipeline impact." },
      ]}
    />
  );
}
