import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Web Development Services",
  description: "Modern websites engineered for speed and conversions.",
};

export default function WebDevelopmentPage() {
  return (
    <ServicePageTemplate
      serviceSlug="web-development"
      title="Web Development"
      description="Design and build high-performance websites that convert visitors into qualified leads."
      bullets={["Next.js websites", "Landing pages", "CRO architecture", "Technical SEO setup"]}
      imageUrl="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1600&auto=format&fit=crop"
      process={[
        "User journey and conversion audit",
        "Wireframing, messaging hierarchy, and UX planning",
        "High-performance build with responsive design",
        "Testing, launch, and conversion tracking setup",
      ]}
      faqs={[
        { q: "Do you redesign existing sites?", a: "Yes, we support redesigns and rebuilds with migration planning." },
        { q: "Is technical SEO included?", a: "Yes, site architecture, speed, and schema best practices are included." },
        { q: "Do you support post-launch updates?", a: "Yes, through retainers or sprint-based support models." },
      ]}
    />
  );
}
