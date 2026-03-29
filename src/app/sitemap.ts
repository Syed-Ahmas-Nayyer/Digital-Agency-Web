import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nexrankagency.com";
  const routes = [
    "",
    "/about",
    "/contact",
    "/case-studies",
    "/blog",
    "/services/seo",
    "/services/paid-ads",
    "/services/social-media",
    "/services/web-development",
    "/services/content-marketing",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
