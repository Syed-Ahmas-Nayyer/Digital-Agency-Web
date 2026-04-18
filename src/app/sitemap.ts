import type { MetadataRoute } from "next";
import { serviceGroups } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://supremetechsystems.com";
  const serviceRoutes = serviceGroups.flatMap((group) => [
    `/services/${group.slug}`,
    ...group.children.map((child) => `/services/${group.slug}/${child.slug}`),
  ]);
  const routes = [
    "",
    "/company-overview",
    "/company-mission",
    "/company-vision",
    "/policies/payment-policies",
    "/policies/contract-terms",
    "/policies/our-usp",
    "/policies/performance-disclaimer",
    "/contact",
    "/case-studies",
    "/blog",
    ...serviceRoutes,
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
