import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { heading } from "@/components/sections/Blocks";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { ServiceHeroVisual } from "@/components/sections/ServiceHeroVisual";
import { CtaBand, FaqSection, ProcessSteps } from "@/components/sections/Shared";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { DocPageData, DocSection } from "@/lib/data/doc-pages";
import { withLinks } from "@/lib/prose";
import { faqSchema, graph, ORG_ID, pageSchema } from "@/lib/schema";
import { openGraph, site } from "@/lib/site";

/* One template for every page whose copy comes from the client's document, so
   they share one spacing and one card style. */

export function docMetadata(page: DocPageData): Metadata {
  const meta = { title: page.metaTitle, description: page.metaDescription };
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: page.path },
    openGraph: openGraph({ ...meta, url: page.path }),
    twitter: { card: "summary_large_image", ...meta },
  };
}

/** Splits a heading so its second half takes the accent colour. */
const split = (text: string) => {
  const words = text.split(" ");
  const cut = Math.ceil(words.length / 2);
  return heading(words.slice(0, cut).join(" "), words.slice(cut).join(" "));
};

const linkStyle = "[&_a]:text-(--accent-text) [&_a]:underline [&_a]:underline-offset-4";

function Buttons({ items, className }: { items: DocSection["buttons"]; className: string }) {
  if (items.length === 0) return null;
  return (
    <div className={className}>
      {items.map((b, i) => (
        <ButtonLink key={b.label} href={b.href} variant={i === 0 ? "primary" : "white"} className="text-center whitespace-normal!">
          {b.label}
        </ButtonLink>
      ))}
    </div>
  );
}

/* Flex rather than grid: a last row that is not full sits in the middle instead
   of leaving a hole on the right. */
function DocCards({ items }: { items: DocSection["cards"] }) {
  const width =
    items.length === 2 || items.length === 4
      ? "w-full md:w-[calc(50%-0.5rem)]"
      : "w-full md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]";
  return (
    <ul className="mt-10 flex flex-wrap justify-center gap-4">
      {items.map((card, i) => (
        <Reveal key={card.title} as="li" delay={(i % 3) * 70} className={width}>
          <div className="card card-hover flex h-full flex-col p-7">
            <h3 className="font-display text-lg text-fg md:text-xl">
              {card.href && !card.cta ? (
                <Link href={card.href} className="hover:text-accent">
                  {card.title}
                </Link>
              ) : (
                card.title
              )}
            </h3>
            {card.body && (
              <p className={`mt-3 text-[0.9375rem] leading-relaxed text-fg-body ${linkStyle}`}>
                {withLinks(card.body)}
              </p>
            )}
            {card.href && card.cta && (
              <p className="mt-auto pt-5 text-sm">
                <Link href={card.href} className="text-(--accent-text) underline underline-offset-4">
                  {card.cta}
                </Link>
              </p>
            )}
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

/** The line leading back to the rest of the site: it closes its section. */
const isWayBack = (text: string) => text.startsWith("Explore [all services]");

function Section({ section }: { section: DocSection }) {
  return (
    <section id={section.id} className="section scroll-mt-20 border-t border-line">
      <div className="shell">
        <SectionHeading title={split(section.title)} introWide intro={section.intro[0] && <span className={linkStyle}>{withLinks(section.intro[0])}</span>} />
        {section.intro.slice(1).filter((t) => !isWayBack(t)).map((text) => (
          <p key={text} className={`mt-4 text-base leading-relaxed text-fg-muted md:text-lg ${linkStyle}`}>
            {withLinks(text)}
          </p>
        ))}

        {section.steps.length > 0 && (
          <div className="mt-10">
            <ProcessSteps
              steps={section.steps.map((s) => ({
                ...s,
                body: <span className="[&_a]:underline [&_a]:underline-offset-4">{withLinks(s.body)}</span>,
              }))}
            />
          </div>
        )}
        {section.cards.length > 0 && <DocCards items={section.cards} />}

        {section.after.map((text) => (
          <p key={text} className={`mx-auto mt-8 max-w-3xl text-center leading-relaxed text-fg-muted ${linkStyle}`}>
            {withLinks(text)}
          </p>
        ))}
        <Buttons items={section.buttons} className="mt-8 flex flex-wrap justify-center gap-3" />
        {/* the way back to the rest of the site closes its section, under the buttons */}
        {section.intro.filter(isWayBack).map((text) => (
          <p key={text} className={`mx-auto mt-8 max-w-3xl text-center leading-relaxed text-fg-muted ${linkStyle}`}>
            {withLinks(text)}
          </p>
        ))}
      </div>
    </section>
  );
}

export function DocPage({ page }: { page: DocPageData }) {
  const url = `${site.url}${page.path}`;
  const listed = page.sections.flatMap((s) => s.cards).filter((c) => c.href?.startsWith("/services/") && c.body);
  const schema = graph([
    ...pageSchema({
      path: page.path,
      name: page.metaTitle,
      description: page.metaDescription,
      type: page.path === "/services" ? "CollectionPage" : "WebPage",
      crumbs: page.crumbs,
      ...(page.path === "/services" ? {} : { extra: { mainEntity: { "@id": `${url}#service` } } }),
    }),
    ...(page.path === "/services"
      ? [
          {
            "@type": "ItemList",
            "@id": `${url}#services`,
            itemListElement: listed.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.title,
              url: `${site.url}${c.href}`,
            })),
          },
        ]
      : [
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: page.crumbs[page.crumbs.length - 1].label,
            description: page.metaDescription,
            url,
            provider: { "@id": ORG_ID },
            areaServed: site.offices.map((o) => o.country),
          },
        ]),
    ...(page.faqs.length > 0 ? [faqSchema(page.path, page.faqs)] : []),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      {/* The heading runs the full width, so the two columns under it are about
          the same height and neither leaves a hole beside the other. */}
      <header className="pt-32 pb-14 md:pt-40 md:pb-20">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 font-label text-[0.6875rem] tracking-wide text-fg-faint">
              <li>
                <Link href="/" className="hover:text-accent">Home</Link>
              </li>
              {page.crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3 text-fg-faint" />
                  {i < page.crumbs.length - 1 ? (
                    <Link href={c.path} className="hover:text-accent">{c.label}</Link>
                  ) : (
                    <span className="text-accent">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <span className="eyebrow">{page.eyebrow}</span>
          <h1 className="mt-5 max-w-4xl text-[clamp(2.25rem,5vw,3.5rem)] text-fg">{split(page.h1)}</h1>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
            <div>
              {page.intro.map((text, i) => (
                <p key={text} className={`${i === 0 ? "text-lg" : "mt-4"} leading-relaxed text-fg-muted ${linkStyle}`}>
                  {withLinks(text)}
                </p>
              ))}
              <Buttons items={page.buttons} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" />
              {page.shortcuts.length > 0 && (
                <nav aria-label="Service categories" className="mt-8 flex flex-wrap gap-2">
                  <p className="w-full text-sm text-fg-muted">Explore by service category</p>
                  {page.shortcuts.map((s) => (
                    <Link
                      key={s.label}
                      href={s.href}
                      className="rounded-full border border-line-strong bg-glass px-3.5 py-1.5 text-xs text-fg-body hover:text-accent"
                    >
                      {s.label}
                    </Link>
                  ))}
                </nav>
              )}
            </div>
            <div className="hidden lg:block">
              {page.path === "/services" ? (
                <div className="mx-auto max-w-[26rem]">
                  <HeroVisual />
                </div>
              ) : (
                <ServiceHeroVisual
                  /* ERP has no drawing of its own and borrows the software one */
                  slug={page.path.startsWith("/services/erp-") ? "software-application-development" : page.path.split("/")[2]}
                />
              )}
            </div>
          </div>
        </div>
      </header>

      {page.sections.filter((s) => s.id !== "more-questions").map((section) => (
        <Section key={section.id} section={section} />
      ))}

      {page.faqs.length > 0 && (
        <div className="border-t border-line">
          <FaqSection faqs={page.faqs} title={heading("Frequently Asked", "Questions")} intro="" />
          {page.sections
            .filter((s) => s.id === "more-questions")
            .map((s) => (
              <div key={s.id} className="shell pb-12 text-center">
                {s.intro.map((text) => (
                  <p key={text} className={`mx-auto max-w-3xl leading-relaxed text-fg-muted ${linkStyle}`}>
                    {withLinks(text)}
                  </p>
                ))}
              </div>
            ))}
        </div>
      )}

      <CtaBand
        title={split(page.cta.title)}
        intro={page.cta.text}
        primaryLabel={page.cta.buttons[0].label}
        secondaryLabel={page.cta.buttons[1]?.label}
        secondaryHref={page.cta.buttons[1]?.href}
      />
    </>
  );
}
