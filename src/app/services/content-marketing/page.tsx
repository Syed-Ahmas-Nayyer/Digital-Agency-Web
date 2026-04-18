import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Content Marketing Services",
  description: "Editorial content strategy that drives traffic and leads.",
};

export default function ContentMarketingPage() {
  return (
    <ServicePageTemplate
      serviceSlug="content-marketing"
      title="Content Marketing"
      description="Turn expertise into demand with strategic content calendars and conversion-focused storytelling."
      bullets={["Editorial planning", "Thought leadership", "Landing page copy", "Distribution strategy"]}
      imageUrl="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1600&auto=format&fit=crop"

      process={[
        "Audience intent and keyword narrative research",
        "Editorial calendar design by funnel stage",
        "Content production with conversion-focused messaging",
        "Distribution, refresh cycles, and performance reporting",
      ]}
      faqs={[
        { q: "Do you only write blog posts?", a: "No, we create guides, landing pages, case studies, and sales enablement assets." },
        { q: "How do you ensure content quality?", a: "Each piece follows editorial QA, intent mapping, and optimization checks." },
        { q: "Can you repurpose existing content?", a: "Yes, we audit and repurpose existing assets for better performance." },
      ]}
    />
  );
}
