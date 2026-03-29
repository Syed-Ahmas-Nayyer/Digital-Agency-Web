import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Paid Ads Services",
  description: "Performance advertising for Google, Meta, and LinkedIn.",
};

export default function PaidAdsPage() {
  return (
    <ServicePageTemplate
      title="Paid Ads Management"
      description="Scale acquisition with full-funnel ad strategy, high-converting creatives, and weekly optimization."
      bullets={["Google Ads", "Meta Ads", "LinkedIn Ads", "Landing page CRO"]}
      process={[
        "Account audit and waste reduction analysis",
        "Campaign architecture and offer-message alignment",
        "Creative, landing page, and audience testing sprints",
        "Budget scaling with profitability guardrails",
      ]}
      faqs={[
        { q: "Can you improve existing ad accounts?", a: "Yes, we can optimize current accounts or rebuild from scratch." },
        { q: "How often do you optimize?", a: "We run weekly optimization cycles and share clear experiment logs." },
        { q: "Do you manage creative strategy?", a: "Yes, including angle testing and creative direction for paid channels." },
      ]}
    />
  );
}
