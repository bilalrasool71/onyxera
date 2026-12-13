import type { Metadata } from "next";
import { BlogList } from "@/components/blog/BlogList";
import { PageHeader } from "@/components/sections/PageHeader";
import { listCategories, listPosts } from "@/lib/blog";
import { graph } from "@/lib/schema";
import { openGraph, site } from "@/lib/site";

const title = "Blog | Onyxera Tech";
const description =
  "Articles from Onyxera Tech on web and software development, automation, SEO, digital marketing and cyber security.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  openGraph: openGraph({ title, description, url: "/blog" }),
};

const schema = graph([
  {
    "@type": "Blog",
    "@id": `${site.url}/blog#blog`,
    name: title,
    description,
    url: `${site.url}/blog`,
    inLanguage: "en-AU",
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
    ],
  },
]);

export default async function Page() {
  /* Read once at build time so the post links are in the HTML itself. The
     browser reads them again, so a new blog still shows without a rebuild.
     If the server is unreachable the page builds empty and fills in later. */
  const [posts, categories] = await Promise.all([
    listPosts(1).catch(() => undefined),
    listCategories().catch(() => undefined),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <PageHeader eyebrow="Blog" title="Latest from our team" intro={description} />
      <BlogList initialPosts={posts} initialCategories={categories} />
    </>
  );
}
