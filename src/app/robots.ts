import type { MetadataRoute } from "next";
import { API_URL, SITE_NAME } from "@/lib/auth";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    /* The second file lists the blog posts and is built by the backend on request. */
    sitemap: [
      `${site.url}/sitemap.xml`,
      `${API_URL}/api/posts/sitemap?siteName=${SITE_NAME}&siteUrl=${site.url}&path=/blog`,
    ],
  };
}

/* Required by `output: "export"` — emitted as a file at build time. */
export const dynamic = "force-static";
