import type { MetadataRoute } from "next";

// Written once at build time (static export).
export const dynamic = "force-static";
import { company } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: new URL("/sitemap.xml", company.siteUrl).toString(),
    host: company.siteUrl,
  };
}
