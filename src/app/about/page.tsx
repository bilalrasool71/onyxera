import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Cards, Closing, heading } from "@/components/sections/Blocks";
import { ClientLogos, CtaBand, MetricStrip, ProcessSteps } from "@/components/sections/Shared";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { aboutMeta, direction, disciplines, locations, offerings, projects, reasons, steps, story, trust } from "@/lib/data/about";
import { aboutStats } from "@/lib/data/agency";
import { graph, ORG_ID, pageSchema } from "@/lib/schema";
import { openGraph, site } from "@/lib/site";

export const metadata: Metadata = {
  /* `absolute` because the title already carries the brand. */
  title: { absolute: aboutMeta.title },
  description: aboutMeta.description,
  alternates: { canonical: "/about" },
  openGraph: openGraph({ ...aboutMeta, url: "/about" }),
  twitter: { card: "summary_large_image", ...aboutMeta },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: graph([
            ...pageSchema({
              path: "/about",
              name: aboutMeta.title,
              description: aboutMeta.description,
              type: "AboutPage",
              crumbs: [{ label: "About", path: "/about" }],
            }),
            /* Only what the page shows: its six service areas. */
            {
              "@type": "ItemList",
              "@id": `${site.url}/about#services`,
              itemListElement: offerings.map((o, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "Service",
                  name: o.title.replace(/^\d+\. /, ""),
                  description: o.body,
                  url: `${site.url}${o.href}`,
                  provider: { "@id": ORG_ID },
                },
              })),
            },
          ]) }}
      />
      {/* ---------------- hero ---------------- */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="shell">
          {/* Services, Contact and every case study already show a trail;
              this page was the only second-level page without one, which the
              structured breadcrumb beside it would have contradicted. Same
              markup as PageHeader's, since this page builds its own hero. */}
          <Reveal immediate>
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 font-label text-[0.6875rem] tracking-wide text-fg-faint">
                <li className="flex items-center gap-1.5">
                  <Link href="/" className="transition-colors duration-300 hover:text-accent">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="size-3 text-fg-faint" />
                  <span className="text-accent">About</span>
                </li>
              </ol>
            </nav>
          </Reveal>
        </div>
        <div className="shell">
          <div>
            <Reveal immediate>
              <span className="eyebrow">About Onyxera</span>
            </Reveal>
            {/* Unwrapped on purpose — see the note on the home page's h1. */}
            <h1 className="mt-6 max-w-4xl text-[clamp(2.25rem,4.8vw,3.75rem)] text-fg">
              About Onyxera Tech:
              <span className="accent-text"> Your Connected Technology Partner</span>
            </h1>
          </div>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal delay={150} immediate>
              <p className="max-w-xl leading-relaxed text-fg-muted">
                Onyxera Tech brings business understanding and technical expertise together to help organisations build better digital products, connect their operations and grow with confidence. Our work spans software and application development, ERP and CRM systems, AI automation, search visibility, digital marketing and cybersecurity.
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-fg-muted">
                We believe technology should make your business easier to run, not more complicated. That is why we begin by understanding your goals, existing systems and the challenges behind your requirements. From an initial conversation to delivery and ongoing improvement, our focus is on building solutions that serve the business and the people using them.
              </p>
            </Reveal>
            <Reveal delay={220} immediate>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/contact" size="lg" withArrow>
                  Start a conversation
                </ButtonLink>
                <ButtonLink href="/services" variant="secondary" size="lg">
                  Explore what we do
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          {/* Supplied photograph, staged from the launch checklist document. */}
          {/* No `Reveal`: at 736px square this photograph is the largest
              thing in this page's fold, which makes it the LCP element, and
              Chromium will not credit an element that was mid-animation, or
              still at opacity 0 waiting on hydration, when it was first
              painted.

              `fetchPriority="high"` is gone. React turns it into a preload
              hint, Next carries that hint inside the prefetched payload for
              this route, and every page in the header that links to /about
              was then downloading this 52KB photograph for a page the visitor
              had not asked for. It cost more on the pages that never show it
              than it saved on the one that does. */}
          <div className="card relative aspect-4/3 overflow-hidden">
            <img
              src="/images/about-hero.webp"
              alt="Onyxera Tech, built on experience, one connected team"
              width={736}
              height={736}
              className="size-full object-cover"
            />
          </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="shell">
          <h2 className="mb-8 text-center font-display text-2xl text-fg md:text-3xl">
            Experience That Shapes the Way We Work
          </h2>
          <MetricStrip metrics={aboutStats} />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("Our Story: Built on Experience.", "Driven by One Vision.")}
            introWide
            intro="The story behind Onyxera Tech draws on more than 25 years of business experience across industries and markets. Building businesses, developing brands and working through operational challenges shaped our understanding of the gap between adopting technology and actually benefiting from it."
          />

          <ol className="mt-16 grid gap-5 md:grid-cols-2">
            {story.map((item, i) => (
              <Reveal key={item.marker} delay={i * 90} as="li" className="h-full">
                <div className="card card-hover group relative h-full overflow-hidden p-8 md:p-9">
                  <span
                    aria-hidden="true"
                    className="absolute top-6 right-7 font-display text-6xl leading-none text-fg-ghost transition-colors duration-300 group-hover:text-accent-quiet md:text-7xl"
                  >
                    {item.marker}
                  </span>
                  <span className="relative grid size-12 place-items-center rounded-xl border border-line-strong bg-glass text-accent">
                    <item.icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="relative mt-6 max-w-md font-display text-lg text-fg md:text-xl">
                    {item.title}
                  </h3>
                  <p className="relative mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-fg-subtle">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("Built on Purpose. Driven by Vision.", "Guided by Mission.")}
          />
          <Cards items={direction} />
        </div>
      </section>

      <section className="section border-t border-line pb-10">
        <div className="shell">
          <SectionHeading
            title={heading("Trusted by Teams", "Across Industries")}
            introWide
            intro="Our relationships reflect the variety of business challenges technology can solve, from content management and customer acquisition to software platforms and connected business operations."
          />
        </div>
      </section>
      <ClientLogos label="Trusted by teams at" />
      <div className="shell pt-10 pb-16 text-center">
        <ButtonLink href="/our-portfolio" variant="white">
          Discover our project experience
        </ButtonLink>
      </div>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("Why Onyxera Tech?", "Different Expertise, One Connected Team.")}
            introWide
            intro="The decisions made by a development team influence marketing performance. The systems used to manage customer enquiries affect sales and operations. The way those systems are integrated affects security and long-term maintenance. We approach these decisions as connected parts of a business, not isolated technical tasks."
          />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 70} className="h-full">
                <div className="card card-hover card-glow group h-full p-7">
                  <span className="grid size-11 place-items-center rounded-xl border border-line-strong bg-glass text-accent">
                    <d.icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-6 font-sans text-base font-semibold text-fg">{d.title}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-fg-subtle">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("The Expertise", "Behind Our Work")}
            introWide
            intro="Our strength comes from connecting different professional disciplines around a shared understanding of the client's requirements. Each area contributes a distinct perspective to the planning, delivery and improvement of digital solutions."
          />
          <Cards items={disciplines} />
          <Closing text="These capabilities are supported by a shared approach to communication, documentation and project delivery. We work with the relevant specialists according to the agreed scope, rather than applying a single technical approach to every engagement." />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("What We Build", "& Deliver")}
            introWide
            intro="Our services are organised around six complementary areas. Each addresses a different part of a business's digital operation, while remaining connected to the others."
          />
          <Cards items={offerings} />
          <Reveal>
            <div className="card mt-10 px-7 py-10 text-center">
              <h3 className="font-display text-xl text-fg">Not Sure Which Service You Need?</h3>
              <p className="mx-auto mt-3 max-w-3xl leading-relaxed text-fg-muted">
                You do not have to decide on a technology or service before speaking with us. Explain what you want to improve, what is causing difficulty and what you have already tried. We can help identify a useful starting point.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/contact">Discuss your requirements</ButtonLink>
                <ButtonLink href="/services" variant="white">Explore all six service areas</ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("Experience Demonstrated", "Through Real Projects")}
            introWide
            intro="A useful way to understand our approach is to look at the problems clients brought to us and the work carried out in response. Our portfolio covers development, search, business operations, automation, marketing and security across different industries."
          />
          <Cards items={projects} />
          <Closing
            text="Each engagement has different requirements and constraints. The results of a particular project should not be treated as a guarantee for another business. We encourage prospective clients to explore the relevant case studies and discuss how the approach could apply to their situation."
            href="/our-portfolio"
            label="View our full portfolio"
          />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("How We Work:", "From Idea to Execution")}
            introWide
            intro="We use a four-stage delivery process to turn business requirements into agreed work. It helps maintain clarity about the problem, the scope and the responsibilities at each stage."
          />
          <div className="mt-16">
            <ProcessSteps steps={steps} />
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("A Connected Approach to", "Client Trust and Global Presence")}
            introWide
            intro="Trust is built through clear responsibilities, open communication and the ability to understand what has been delivered. We aim to make the relationship straightforward from the first conversation, whether the work involves a single service or a longer-term digital partnership."
          />
          <Cards items={trust} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {locations.map((l) => (
              <li key={l.country} className="card p-7">
                <p className="font-semibold text-fg">{l.country}</p>
                <p className="mt-2 text-[0.9375rem] text-fg-body">{l.address}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col items-center gap-3 text-center text-fg-body">
            <p>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="text-(--accent-text) underline underline-offset-4">{site.email}</a>
            </p>
            <p>
              Phone:{" "}
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-(--accent-text) underline underline-offset-4">{site.phone}</a>
            </p>
            <ButtonLink href="/contact" variant="white">See our contact details</ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        title={heading("Have a Problem", "Worth Solving?")}
        intro="Whether you are planning a new digital product, improving the way your business operates or looking for a more connected approach to growth, begin with the challenge rather than the technology. Tell us what you are trying to achieve. We will help you understand the options, identify the right starting point and discuss a practical next step."
        primaryLabel="Start a project"
        secondaryHref="/our-portfolio"
        secondaryLabel="See what we build"
      />
    </>
  );
}
