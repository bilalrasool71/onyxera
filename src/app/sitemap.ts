import type { MetadataRoute } from "next";
import { services } from "@/lib/data/services";
import { caseStudies } from "@/lib/data/case-studies";
import { docPages } from "@/lib/data/doc-pages";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/platforms",
    "/automation-solutions",
    "/platforms/gohighlevel",
    /* The platform pages. Hidden from the Platforms menu or not, each one is a
       real landing page with its own copy and structured data, so it belongs
       here whether or not the header links to it. */
    "/platforms/odoo-erp",
    "/platforms/frappe-erpnext",
    "/platforms/shopify-development-services",
    "/cybersecurity-solutions",
    "/custom-development-solutions",
    "/digital-marketing-services",
    "/seo-services",
    "/our-portfolio",
    "/blog",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/disclaimer",
    "/cookie-policy",
    "/returns-refunds-policy",
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path.includes("policy") || path.includes("terms") || path.includes("disclaimer") ? 0.3 : 0.8,
  }));

  const caseStudyRoutes = caseStudies.map((c) => ({
    url: `${site.url}/our-portfolio/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  /* The pages written from the client's document, other than /services. */
  const childRoutes = docPages.slice(1).map((p) => ({
    url: `${site.url}${p.path}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  /* Those with a document page of their own are already in the list above. */
  const serviceRoutes = services.filter((s) => !docPages.some((p) => p.path === `/services/${s.slug}`)).map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));


  return [...staticRoutes, ...serviceRoutes, ...childRoutes, ...caseStudyRoutes];
}

/* Required by `output: "export"` — emitted as a file at build time. */
export const dynamic = "force-static";
