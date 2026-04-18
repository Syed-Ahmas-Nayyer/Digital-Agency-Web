import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import StatsCounter from "@/components/sections/StatsCounter";
import ServicesOverview from "@/components/sections/ServicesOverview";
import CaseStudyHighlight from "@/components/sections/CaseStudyHighlight";
import Testimonials from "@/components/sections/Testimonials";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CTABanner from "@/components/sections/CTABanner";
import BlogPreview from "@/components/sections/BlogPreview";
import ProcessTimeline from "@/components/sections/ProcessTimeline";

export const metadata: Metadata = {
  title: "Digital Marketing Agency",
  description: "Premium digital marketing agency website by Supreme Tech Systems.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <StatsCounter />
      <ServicesOverview />
      <ProcessTimeline />
      <CaseStudyHighlight />
      <Testimonials />
      <WhyChooseUs />
      <CTABanner />
      <BlogPreview />
    </>
  );
}
