/* Search tags and schema for the blog, worked out from the post itself so nobody
   has to fill them in. A value typed in the editor's SEO box wins. */

import { postPath, type Post } from "@/lib/posts";
import { organizationSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const plain = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

/** The opening of the first paragraph, cut at a whole word. */
export function autoDescription(html: string) {
  const first = html.match(/<p\b[^>]*>[\s\S]*?<\/p>/gi)?.map(plain).find(Boolean) ?? plain(html);
  if (first.length <= 160) return first;
  return first.slice(0, first.lastIndexOf(" ", 160)).trim();
}

export const firstImage = (html: string) => html.match(/<img\b[^>]*?\bsrc="(https:[^"]+)"/i)?.[1];

export const wordCount = (html: string) => plain(html).split(" ").filter(Boolean).length;

export const autoTitle = (title: string) => `${title} | ${site.name}`;

export function postMeta(post: Post) {
  return {
    title: post.metaTitle?.trim() || autoTitle(post.title),
    description: post.metaDescription?.trim() || post.seo?.description || autoDescription(post.contentHtml),
    url: `${site.url}${postPath(post)}`,
    image: post.coverImage || firstImage(post.contentHtml) || `${site.url}/opengraph-image.png`,
  };
}

/** The backend's BlogPosting, Breadcrumb and FAQ data, tied to this company. */
export function postSchema(post: Post): object[] {
  const meta = postMeta(post);
  const company = organizationSchema();
  const publisher = {
    "@type": "Organization",
    "@id": company["@id"],
    name: company.name,
    url: company.url,
    logo: company.logo,
  };

  return (post.seo?.schema ?? []).map((item) => {
    const node = item as Record<string, unknown>;
    if (node["@type"] === "BlogPosting") {
      return {
        ...node,
        url: meta.url,
        mainEntityOfPage: meta.url,
        description: meta.description,
        image: meta.image,
        author: publisher,
        publisher,
        inLanguage: "en-AU",
        wordCount: wordCount(post.contentHtml),
        ...(post.category ? { articleSection: post.category.name } : {}),
      };
    }
    if (node["@type"] === "BreadcrumbList") {
      const crumbs = [
        ["Home", `${site.url}/`],
        ["Blog", `${site.url}/blog`],
        ...(post.category
          ? [[post.category.name, `${site.url}/blog?category=${post.category.slug}`]]
          : []),
        [post.title, meta.url],
      ];
      return {
        ...node,
        itemListElement: crumbs.map(([name, url], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: url,
        })),
      };
    }
    return node;
  });
}

/** Writes the post's tags into <head>; the page itself is the same for every post. */
export function applyPostMeta(post: Post) {
  const meta = postMeta(post);

  function set(attr: "name" | "property", key: string, content: string) {
    let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attr, key);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
  }

  document.title = meta.title;
  set("name", "description", meta.description);
  set("property", "og:type", "article");
  set("property", "og:title", meta.title);
  set("property", "og:description", meta.description);
  set("property", "og:url", meta.url);
  set("property", "og:image", meta.image);
  set("name", "twitter:card", "summary_large_image");
  set("name", "twitter:title", meta.title);
  set("name", "twitter:description", meta.description);
  set("name", "twitter:image", meta.image);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = meta.url;
}
