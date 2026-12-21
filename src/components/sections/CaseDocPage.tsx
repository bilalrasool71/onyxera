import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { heading } from "@/components/sections/Blocks";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { ServiceHeroVisual } from "@/components/sections/ServiceHeroVisual";
import { CtaBand, FaqSection } from "@/components/sections/Shared";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCaseStudy } from "@/lib/data/case-studies";
import { caseFigures, cardThumbs, platformHeroes, type CaseFigure } from "@/lib/data/case-figures";
import type { CaseBlock, CaseDocData, CasePara, CaseSection } from "@/lib/data/doc-cases";
import { withLinks } from "@/lib/prose";
import { faqSchema, graph, ORG_ID, pageSchema } from "@/lib/schema";
import { openGraph, site } from "@/lib/site";

/* One template for the portfolio and platform pages whose copy comes from the
   client's document: the two index pages, the ten case studies and the four
   platform pages. Pictures are looked up by the heading they sit under. */

const slugOf = (path: string) => path.split("/")[2];
const isIndex = (path: string) => path === "/our-portfolio" || path === "/platforms";
const isCase = (path: string) => path.startsWith("/our-portfolio/");

const crumbLabel: Record<string, string> = {
  "mobile-amusements": "Mobile Amusements",
  "southern-clinic": "Southern Clinic",
  snowads: "SnowAds",
  "iot-hardware-social-growth": "IoT Hardware Social Growth",
  "erp-integration-automation": "ERP Integration & Automation",
  "ecommerce-product-discovery": "Ecommerce Product Discovery",
  "tax-document-automation": "Tax Document Automation",
  "customer-portal-security-assessment": "Customer Portal Security",
  "cloud-security-assessment": "Cloud Security Assessment",
  "web-application-penetration-testing": "Web Application Penetration Testing",
  gohighlevel: "GoHighLevel",
  "odoo-erp": "Odoo ERP",
  "frappe-erpnext": "Frappe ERPNext",
  "shopify-development-services": "Shopify Development Services",
};

/* Cases with no picture of their own borrow the drawing of the service they belong to. */
const visualSlug: Record<string, string> = {
  "erp-integration-automation": "ai-automation-integration",
  "tax-document-automation": "ai-automation-integration",
  "customer-portal-security-assessment": "cybersecurity-data-protection",
  "cloud-security-assessment": "cybersecurity-data-protection",
  "web-application-penetration-testing": "cybersecurity-data-protection",
};

function heroOf(page: CaseDocData): CaseFigure | undefined {
  return isCase(page.path) ? caseFigures[slugOf(page.path)]?.hero : platformHeroes[page.path];
}

export function caseDocMetadata(page: CaseDocData): Metadata {
  const meta = { title: page.metaTitle, description: page.metaDescription };
  const hero = heroOf(page);
  const share = hero ? [{ url: hero.src, width: hero.width, height: hero.height, alt: hero.alt }] : undefined;
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: page.path },
    openGraph: { ...openGraph({ ...meta, url: page.path }), ...(share ? { images: share } : {}) },
    twitter: { card: "summary_large_image", ...meta, ...(share ? { images: [hero!.src] } : {}) },
  };
}

/** Splits a heading so its second half takes the accent colour. */
const split = (text: string) => {
  const words = text.split(" ");
  const cut = Math.ceil(words.length / 2);
  return heading(words.slice(0, cut).join(" "), words.slice(cut).join(" "));
};

const linkStyle = "[&_a]:text-(--accent-text) [&_a]:underline [&_a]:underline-offset-4";

function Para({ para, className }: { para: CasePara; className?: string }) {
  return (
    <p className={`${className ?? ""} leading-relaxed ${linkStyle}`}>
      {para.lead && <strong className="font-semibold text-fg">{para.lead} </strong>}
      {withLinks(para.text ?? "")}
    </p>
  );
}

function Figure({ fig }: { fig: CaseFigure }) {
  return (
    <figure className={fig.height > fig.width ? "mx-auto max-w-[24rem]" : ""}>
      <img
        src={fig.src}
        width={fig.width}
        height={fig.height}
        alt={fig.alt}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-lg border border-line bg-glass"
      />
      <figcaption className="mt-3 text-sm leading-relaxed text-fg-muted">{fig.caption ?? fig.alt}</figcaption>
    </figure>
  );
}

/** Pictures in a row of their own: one sits centred, several share the width. */
function FigureGrid({ figs }: { figs: CaseFigure[] }) {
  const cols = figs.length === 1 ? "mx-auto max-w-3xl" : figs.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <div className={`mt-10 grid gap-6 ${cols}`}>
      {figs.map((f) => (
        <Reveal key={f.src}>
          <Figure fig={f} />
        </Reveal>
      ))}
    </div>
  );
}

/** A card per linked heading, each with the picture of the page it leads to. */
function LinkCards({ blocks }: { blocks: CaseBlock[] }) {
  const width =
    blocks.length === 2 || blocks.length === 4
      ? "w-full md:w-[calc(50%-0.5rem)]"
      : "w-full md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]";
  return (
    <ul className="mt-10 flex flex-wrap justify-center gap-4">
      {blocks.map((b, i) => {
        const thumb = b.href ? cardThumbs[b.href] : undefined;
        return (
          <Reveal key={b.sub} as="li" delay={(i % 3) * 70} className={width}>
            <div className="card card-hover flex h-full flex-col">
              {thumb && (
                <Link href={b.href!} tabIndex={-1} className="block aspect-[16/10] overflow-hidden border-b border-line bg-glass">
                  <img
                    src={thumb.src}
                    width={thumb.width}
                    height={thumb.height}
                    alt={thumb.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full ${thumb.contain ? "object-contain p-4" : "object-cover object-top"}`}
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-lg text-fg md:text-xl">
                  <Link href={b.href!} className="hover:text-accent">
                    {b.sub}
                  </Link>
                </h3>
                {b.paras.map((p) => (
                  <Para key={p.text} para={p} className="mt-3 text-[0.9375rem] text-fg-body" />
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}

/** Headed blocks with no picture: a card each. */
function TextCards({ blocks }: { blocks: CaseBlock[] }) {
  const width =
    blocks.length === 2 || blocks.length === 4
      ? "w-full md:w-[calc(50%-0.5rem)]"
      : "w-full md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]";
  return (
    <ul className="mt-10 flex flex-wrap justify-center gap-4">
      {blocks.map((b, i) => (
        <Reveal key={b.sub} as="li" delay={(i % 3) * 70} className={width}>
          <div className="card card-hover flex h-full flex-col p-7">
            <h3 className="font-display text-lg text-fg md:text-xl">{b.sub}</h3>
            {b.paras.map((p) => (
              <Para key={p.text} para={p} className="mt-3 text-[0.9375rem] text-fg-body" />
            ))}
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

/** Headed blocks that carry pictures: text on one side, the pictures on the other. */
function PictureRows({ blocks, at }: { blocks: CaseBlock[]; at: Record<string, CaseFigure[]> }) {
  return (
    <div className="mt-10 space-y-12">
      {blocks.map((b, i) => {
        const figs = at[b.sub!] ?? [];
        const text = (
          <div>
            <h3 className="font-display text-xl text-fg md:text-2xl">{b.sub}</h3>
            {b.paras.map((p) => (
              <Para key={p.text} para={p} className="mt-3 text-base text-fg-muted md:text-lg" />
            ))}
          </div>
        );
        if (figs.length === 0) return <div key={b.sub} className="max-w-3xl">{text}</div>;
        const flip = i % 2 === 1;
        return (
          <div
            key={b.sub}
            className={`grid gap-8 lg:items-center lg:gap-14 ${flip ? "lg:grid-cols-[0.95fr_1.05fr]" : "lg:grid-cols-[1.05fr_0.95fr]"}`}
          >
            <div className={flip ? "lg:order-2" : ""}>{text}</div>
            <Reveal className={`space-y-6 ${flip ? "lg:order-1" : ""}`}>
              {figs.map((f) => (
                <Figure key={f.src} fig={f} />
              ))}
            </Reveal>
          </div>
        );
      })}
    </div>
  );
}

function Section({ section, at }: { section: CaseSection; at: Record<string, CaseFigure[]> }) {
  const open = section.blocks.find((b) => !b.sub);
  const subs = section.blocks.filter((b) => b.sub);
  const figs = at[section.title] ?? [];
  const lists = (open?.paras ?? []).some((p) => p.lead);
  const intro = open && !lists ? open.paras : [];

  const opening = (
    <>
      <SectionHeading
        title={split(section.title)}
        introWide
        intro={intro[0] && <span className={linkStyle}>{withLinks(intro[0].text ?? "")}</span>}
      />
      {intro.slice(1).map((p) => (
        <Para key={p.text} para={p} className="mt-4 text-base text-fg-muted md:text-lg" />
      ))}
      {lists && (
        <div className="mt-8 space-y-3">
          {open!.paras.map((p) => (
            <Reveal key={p.lead ?? p.text}>
              <div className="card p-5 md:p-6">
                <Para para={p} className="text-[0.9375rem] text-fg-body md:text-base" />
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </>
  );

  /* a card section: every heading links to another page */
  if (subs.length > 0 && subs.every((b) => b.href)) {
    return (
      <section className="section scroll-mt-20 border-t border-line">
        <div className="shell">
          {opening}
          <LinkCards blocks={subs} />
        </div>
      </section>
    );
  }

  const subFigs = subs.some((b) => (at[b.sub!] ?? []).length > 0);
  /* one or two pictures sit beside the opening text, more go in a row under it */
  const beside = figs.length > 0 && figs.length <= 2 && subs.length === 0;

  return (
    <section className="section scroll-mt-20 border-t border-line">
      <div className="shell">
        {beside ? (
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div>{opening}</div>
            <Reveal className="space-y-6">
              {figs.map((f) => (
                <Figure key={f.src} fig={f} />
              ))}
            </Reveal>
          </div>
        ) : (
          opening
        )}
        {subs.length > 0 && (subFigs ? <PictureRows blocks={subs} at={at} /> : <TextCards blocks={subs} />)}
        {figs.length > 0 && !beside && <FigureGrid figs={figs} />}
      </div>
    </section>
  );
}

export function CaseDocPage({ page }: { page: CaseDocData }) {
  const url = `${site.url}${page.path}`;
  const slug = slugOf(page.path);
  const index = isIndex(page.path);
  const caseStudy = isCase(page.path);
  const hero = heroOf(page);
  const at = caseStudy ? (caseFigures[slug]?.at ?? {}) : {};
  const study = caseStudy ? getCaseStudy(slug) : undefined;
  const label = index ? (page.path === "/platforms" ? "Platforms" : "Our Portfolio") : crumbLabel[slug];
  const parent = caseStudy
    ? { label: "Our Portfolio", path: "/our-portfolio" }
    : { label: "Platforms", path: "/platforms" };
  const crumbs = index
    ? [{ label, path: page.path }]
    : [parent, { label, path: page.path }];
  const heroUrl = hero ? `${site.url}${hero.src}` : undefined;
  const heroSchema = hero
    ? { image: heroUrl, primaryImageOfPage: { "@type": "ImageObject", url: heroUrl, width: hero.width, height: hero.height, caption: hero.alt } }
    : {};
  const cards = page.sections.flatMap((s) => s.blocks).filter((b) => b.href);

  const schema = graph([
    ...pageSchema({
      path: page.path,
      name: page.metaTitle,
      description: page.metaDescription,
      type: index ? "CollectionPage" : "WebPage",
      crumbs,
      extra: {
        ...heroSchema,
        ...(index ? {} : { mainEntity: { "@id": `${url}#${caseStudy ? "project" : "service"}` } }),
      },
    }),
    ...(index
      ? [
          {
            "@type": "ItemList",
            "@id": `${url}#list`,
            itemListElement: cards.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.sub,
              url: `${site.url}${c.href}`,
            })),
          },
        ]
      : caseStudy
        ? [
            {
              "@type": "CreativeWork",
              "@id": `${url}#project`,
              name: page.h1,
              abstract: page.metaDescription,
              description: page.intro[0].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
              url,
              creator: { "@id": ORG_ID },
              ...(study ? { about: study.serviceName } : {}),
              ...(study?.disciplines?.length ? { keywords: study.disciplines.join(", ") } : {}),
              ...(study?.industry ? { audience: { "@type": "Audience", audienceType: study.industry } } : {}),
              ...(heroUrl ? { image: heroUrl } : {}),
            },
          ]
        : [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: page.h1,
              description: page.metaDescription,
              url,
              ...(heroUrl ? { image: heroUrl } : {}),
              provider: { "@id": ORG_ID },
              areaServed: site.offices.map((o) => o.country),
            },
          ]),
    ...(page.faqs.length > 0 ? [faqSchema(page.path, page.faqs)] : []),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <header className="pt-32 pb-14 md:pt-40 md:pb-20">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 font-label text-[0.6875rem] tracking-wide text-fg-faint">
              <li>
                <Link href="/" className="hover:text-accent">Home</Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3 text-fg-faint" />
                  {i < crumbs.length - 1 ? (
                    <Link href={c.path} className="hover:text-accent">{c.label}</Link>
                  ) : (
                    <span className="text-accent">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div>
              <span className="eyebrow">{caseStudy || page.path === "/our-portfolio" ? "OUR PORTFOLIO" : "PLATFORMS"}</span>
              <h1 className="mt-5 text-[clamp(2.25rem,4.4vw,3.5rem)] text-fg">{split(page.h1)}</h1>
              {page.intro.map((text, i) => (
                <p key={text} className={`${i === 0 ? "mt-8 text-lg" : "mt-4"} leading-relaxed text-fg-muted ${linkStyle}`}>
                  {withLinks(text)}
                </p>
              ))}
              {study && (
                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
                  <div>
                    <dt className="inline text-fg-faint">Sector: </dt>
                    <dd className="inline text-fg-body">{study.industry}</dd>
                  </div>
                  <div>
                    <dt className="inline text-fg-faint">Service: </dt>
                    <dd className="inline text-fg-body">{study.serviceName}</dd>
                  </div>
                </dl>
              )}
              {page.buttons.length > 0 && (
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {page.buttons.map((b, i) => (
                    <ButtonLink key={b.label} href={b.href} variant={i === 0 ? "primary" : "white"} className="text-center whitespace-normal!">
                      {b.label}
                    </ButtonLink>
                  ))}
                </div>
              )}
            </div>
            <div className={hero ? "" : "hidden lg:block"}>
              {hero ? (
                <img
                  src={hero.src}
                  width={hero.width}
                  height={hero.height}
                  alt={hero.alt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className={`h-auto w-full rounded-lg border border-line ${hero.height > hero.width ? "mx-auto max-w-[24rem]" : ""}`}
                />
              ) : visualSlug[slug] ? (
                <ServiceHeroVisual slug={visualSlug[slug]} />
              ) : (
                <div className="mx-auto max-w-[26rem]">
                  <HeroVisual />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {page.sections.map((section) => (
        <Section key={section.title} section={section} at={at} />
      ))}

      {page.faqs.length > 0 && (
        <div className="border-t border-line">
          <FaqSection faqs={page.faqs} title={split(page.faqTitle ?? "Frequently Asked Questions")} intro="" />
        </div>
      )}

      <CtaBand
        title={split(page.cta.title)}
        intro={<span className={linkStyle}>{withLinks(page.cta.text.join(" "))}</span>}
        primaryLabel={page.cta.buttons[0].label}
        secondaryLabel={page.cta.buttons[1]?.label}
        secondaryHref={page.cta.buttons[1]?.href}
      />
    </>
  );
}
