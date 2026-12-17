import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { Cards, Closing, heading } from "@/components/sections/Blocks";
import { ClientLogos, CtaBand, FaqSection, ProcessSteps } from "@/components/sections/Shared";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Principles } from "@/components/sections/Principles";
import { ClientStorySlider } from "@/components/sections/ClientStorySlider";
import { Reveal } from "@/components/ui/Reveal";
import { engagementSteps, homeFaqs } from "@/lib/data/agency";
import {
  challenges,
  expertise,
  featuredWork,
  homeMeta,
  homeServices,
  industries,
  insightTopics,
  platforms,
  specialists,
} from "@/lib/data/home";
import { faqSchema, graph, ORG_ID, pageSchema } from "@/lib/schema";
import { openGraph, site } from "@/lib/site";

/* Self-referencing canonical; metadataBase resolves it against site.url. */
export const metadata: Metadata = {
  /* `absolute` because the title already carries the brand. */
  title: { absolute: homeMeta.title },
  description: homeMeta.description,
  alternates: { canonical: "/" },
  openGraph: openGraph({ ...homeMeta, url: "/" }),
  twitter: { card: "summary_large_image", ...homeMeta },
};

export default function HomePage() {
  return (
    <>
      {/* No breadcrumb: this is the root. WebSite and Organization come from
          the layout, which emits them on every page. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: graph([
            ...pageSchema({
              path: "/",
              name: homeMeta.title,
              description: homeMeta.description,
            }),
            /* Only what the page shows: its six services and its questions. */
            {
              "@type": "ItemList",
              "@id": `${site.url}/#services`,
              itemListElement: homeServices.map((service, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "Service",
                  name: service.title,
                  description: service.body[0],
                  url: `${site.url}${service.href}`,
                  provider: { "@id": ORG_ID },
                },
              })),
            },
            faqSchema("/", homeFaqs),
          ]) }}
      />
      <Hero />
      <ClientLogos />

      <section className="section">
        <div className="shell">
          <SectionHeading
            title={heading("Business Challenges", "We Help Solve")}
            introWide
            intro="Growth becomes harder when your website, software, people and processes are working against each other. At Onyxera Tech, we help you identify what is limiting your business and choose practical digital solutions that address the cause, not just the symptoms."
          />
          <Cards items={challenges} />
          <Closing
            text="Not sure where the problem starts? We can help you establish priorities before you invest in a new website, platform, campaign or automation."
            href="/contact"
            label="Discuss your business challenges"
          />
        </div>
      </section>

      <section className="section border-t border-line" id="services">
        <div className="shell">
          <SectionHeading
            title={heading("One Partner for Everything", "Your Business Runs On")}
            introWide
            intro="Your development team should understand your marketing goals. Your marketing campaigns should lead to a website that converts. Your CRM should capture those enquiries, and your automation should remove the repetitive work that slows your team down. Security needs to support all of it."
          />
          <p className="mt-4 max-w-3xl leading-relaxed text-fg-muted">
            Instead of managing separate vendors and disconnected projects, work with one team that
            understands how these disciplines fit together.
          </p>
          <ButtonLink href="/services" variant="white" className="mt-7">
            Explore all services
          </ButtonLink>

          <ul className="mt-12 grid gap-4 lg:grid-cols-2">
            {homeServices.map((service, i) => (
              <Reveal key={service.title} as="li" delay={(i % 2) * 80} className="h-full">
                <div className="card card-hover flex h-full flex-col p-7 md:p-8">
                  <span className="font-label text-[0.625rem] tracking-[0.2em] text-fg-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-xl text-fg">
                    <Link href={service.href} className="hover:text-accent">
                      {service.title}
                    </Link>
                  </h3>
                  {service.body.map((text) => (
                    <p key={text} className="mt-4 text-[0.9375rem] leading-relaxed text-fg-body">
                      {text}
                    </p>
                  ))}
                  <Link
                    href={service.href}
                    className="mt-auto pt-6 font-display text-sm text-(--accent-text) hover:underline"
                  >
                    {service.cta}
                  </Link>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal>
            <div className="card mt-4 flex flex-col items-start gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-8">
              <div className="max-w-2xl">
                <h3 className="font-display text-lg text-fg md:text-xl">
                  Not Sure Which Service You Need?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-subtle">
                  You do not need to know the name of the solution before you speak to us. Tell us
                  what is slowing your business down, what you want to achieve and what you have
                  already tried. We will recommend the service or combination of services that makes
                  sense for your situation.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <ButtonLink href="/contact" withArrow>
                  Book an introductory call
                </ButtonLink>
                <ButtonLink href="/services" variant="white">
                  Compare our services
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("Platforms &", "Technology Expertise")}
            introWide
            intro="The right platform should make your business easier to manage, not create another system your team has to work around. We help businesses implement, customise and connect established platforms based on their existing processes, technical requirements and long-term goals."
          />
          <Cards items={platforms} columns="md:grid-cols-2" />
          <Closing
            text="Not every business needs the same platform. Tell us how your operations run, and we will help you assess which option fits your requirements — even if the best answer is to improve the systems you already have."
            href="/contact"
            label="Discuss the right platform for your business"
          />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("Industries", "We Work With")}
            introWide
            intro="Different industries have different customer journeys, operational requirements and technology constraints. We adapt our development, automation, business systems, marketing and security solutions to the work your organisation actually needs to do. Explore how our capabilities apply across these sectors, informed by our existing project experience."
          />
          <Cards items={industries} columns="md:grid-cols-2" />
          <Closing
            text="Your industry is the starting point, not a template. We assess your business requirements, existing tools and customer expectations before recommending the right combination of services."
            href="/our-portfolio"
            label="Explore our project experience"
          />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("The Standards Behind", "Our Work")}
            introWide
            intro="Good work starts with understanding the problem, choosing the right approach and making sure the solution delivers value beyond launch. These six principles guide the way we work across every discipline."
          />
          <Principles />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("Meet the People Behind", "Your Digital Success")}
            introWide
            intro="Good digital work brings together more than one technical discipline. Our multidisciplinary approach connects the specialists responsible for building your technology, improving your operations, growing your visibility and protecting your systems."
          />
          <Cards items={specialists} />
          <Closing text="These disciplines work together around agreed priorities, so technology, marketing and security decisions support one another rather than creating separate problems." />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("Expertise Backed by", "Professional Knowledge")}
            introWide
            intro="We believe professional expertise should be demonstrated through the decisions we make, the work we deliver and the way we explain it. Our approach combines practical implementation experience with disciplined technical and business practices."
          />
          <Cards items={expertise} />
          <Closing
            text="Our project experience provides a practical view of how these principles translate into business solutions."
            href="/our-portfolio"
            label="See our expertise in practice"
          />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("From Idea to Execution:", "Our Process")}
            introWide
            intro="A clear four-step process turns business challenges into practical, measurable work. Whether you need a web development company for a new project or a partner to improve existing operations, the process begins the same way."
          />
          <div className="mt-14">
            <ProcessSteps steps={engagementSteps} />
          </div>
        </div>
      </section>

      <section className="section border-t border-line" id="work">
        <div className="shell">
          <SectionHeading
            title={heading("Our Work That Drives", "Real Results")}
            introWide
            intro="Explore how we have approached real business challenges across software, search and connected operations. Our projects focus on practical outcomes rather than technology for its own sake."
          />
          <ul className="mt-14 grid gap-4 lg:grid-cols-3">
            {featuredWork.map((work, i) => (
              <Reveal key={work.href} as="li" delay={i * 80} className="h-full">
                <Link href={work.href} className="card card-hover flex h-full flex-col p-7">
                  <h3 className="font-display text-lg text-fg md:text-xl">{work.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-body">{work.body}</p>
                  <span className="mt-auto pt-6 font-display text-sm text-(--accent-text)">
                    {work.cta}
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <Closing href="/our-portfolio" label="View all case studies" />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading title={heading("What Our", "Clients Say")} />
          {/* Real clients and real quotes, supplied by the client. */}
          <Reveal>
            <ClientStorySlider className="mt-14 -mx-2.5" />
          </Reveal>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("Insights, Resources &", "Expert Knowledge")}
            introWide
            intro="Make informed technology and digital growth decisions with practical articles, guides and explanations. Explore our insights into software engineering, enterprise systems, intelligent automation and search marketing, written to help business owners and decision-makers understand their options."
          />
          <Cards items={insightTopics} columns="md:grid-cols-2" />
          <Closing href="/blog" label="Explore our blog and latest insights" />
        </div>
      </section>

      <div className="border-t border-line">
        <FaqSection faqs={homeFaqs} title={heading("Frequently Asked", "Questions")} intro="" />
      </div>

      <CtaBand
        title={heading("Have an Idea? Let\u2019s Build", "the Right Solution.")}
        intro="Tell us what you want to build, what is not working or where your business needs to improve. We will help you identify the right starting point, explain the available options and agree a practical way forward."
        primaryLabel="Book a free consultation"
        secondaryHref="/our-portfolio"
        secondaryLabel="See what we build"
      />
    </>
  );
}
