import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export const metadata: Metadata = {
  title: "AI Solutions Services",
  description: "AI chatbot, automation, and analytics solutions by Supreme Tech Systems.",
};

export default function AISolutionsPage() {
  return (
    <ServicePageTemplate
      serviceSlug="ai-solutions"
      title="AI Solutions"
      description="Deploy practical AI systems to automate workflows, improve customer support, and centralize insights."
      bullets={["Conversational chatbots", "Workflow automations", "Analytics dashboards", "AI consultation"]}
      imageUrl="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1600&auto=format&fit=crop"
      process={[
        "Business process mapping and AI opportunity identification",
        "Workflow architecture and implementation planning",
        "Model integration, testing, and rollout",
        "Performance monitoring and optimization cycles",
      ]}
      faqs={[
        { q: "Can AI integrate with existing systems?", a: "Yes, we connect automation and chatbot layers with existing tools where possible." },
        { q: "Do you provide dashboard reporting?", a: "Yes, we set up analytics dashboards for performance and operational visibility." },
        { q: "Will you train our team?", a: "Yes, we include onboarding sessions for internal team adoption." },
      ]}
    />
  );
}
