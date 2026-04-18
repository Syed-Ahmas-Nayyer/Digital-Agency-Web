import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Social Media Services",
  description: "Social media growth strategy and execution services.",
};

export default function SocialMediaPage() {
  return (
    <ServicePageTemplate
      serviceSlug="social-media"
      title="Social Media Marketing"
      description="Build community, brand authority, and demand with modern social content and campaign strategy."
      bullets={["Content strategy", "Creative direction", "Community growth", "Performance reporting"]}
      imageUrl="https://images.unsplash.com/photo-1611262588024-d12430b98920?q=80&w=1600&auto=format&fit=crop"
      process={[
        "Brand voice and platform opportunity mapping",
        "Content pillars, posting cadence, and creative planning",
        "Production, publishing, and community management",
        "Engagement analytics and iteration for reach and quality",
      ]}
      faqs={[
        { q: "Do you create content calendars?", a: "Yes, we provide monthly content calendars tied to campaign objectives." },
        { q: "Which platforms do you support?", a: "LinkedIn, Instagram, Facebook, X, and YouTube Shorts strategies." },
        { q: "Can social drive leads?", a: "With the right funnel and offer, social can become a strong demand channel." },
      ]}
    />
  );
}
