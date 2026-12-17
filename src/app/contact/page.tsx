import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { Cards, heading } from "@/components/sections/Blocks";
import { FaqSection } from "@/components/sections/Shared";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { withLinks } from "@/lib/prose";
import { faqSchema, graph, pageSchema } from "@/lib/schema";
import { openGraph, site } from "@/lib/site";

const meta = {
  title: "Contact Us | Onyxera Tech | Discuss Your Digital Project",
  description:
    "Contact Us Onyxera Tech to discuss software development, ERP, CRM, AI automation, SEO, digital marketing or cybersecurity. Let's find the right solution.",
};

export const metadata: Metadata = {
  /* `absolute` because the title already carries the brand. */
  title: { absolute: meta.title },
  description: meta.description,
  alternates: { canonical: "/contact" },
  openGraph: openGraph({ ...meta, url: "/contact" }),
  twitter: { card: "summary_large_image", ...meta },
};

const nextSteps = [
  { title: "01. We Review Your Enquiry", body: "Our team considers the information you provide and identifies the relevant area of expertise for your requirements." },
  { title: "02. We Understand Your Requirements", body: "We discuss your goals, current setup, priorities and any constraints that may influence the project. This helps us understand the problem before suggesting an approach." },
  { title: "03. We Discuss the Next Steps", body: "Where there is a suitable fit, we explain the potential options, clarify what additional information is needed and discuss the scope, deliverables and estimated timeline before work begins." },
];

const faqs = [
  { q: "Can I contact you if I am not sure which service I need?", a: "Yes. Simply describe the challenge or outcome you have in mind. We can help you identify whether development, business systems, automation, marketing, security or a combination of services is appropriate." },
  { q: "What information should I include in my enquiry?", a: "A short description of your business, the problem you want to solve and your goals is enough to start. If you have an existing website, platform or project requirements, include those details where relevant." },
  { q: "Can you help improve an existing website, application or business system?", a: "Yes. We can discuss your existing technology and identify whether targeted improvements, integration or a new solution would be more appropriate. You do not necessarily need to replace what you already have." },
  { q: "Can I discuss ongoing support as well as a new project?", a: "Yes. Let us know whether you need a new implementation, improvements to an existing solution or ongoing support. We can discuss suitable arrangements based on the requirements and scope of your engagement." },
];

export default function ContactPage() {
  const schema = graph([
    ...pageSchema({
      path: "/contact",
      name: meta.title,
      description: meta.description,
      type: "ContactPage",
      crumbs: [{ label: "Contact", path: "/contact" }],
    }),
    faqSchema("/contact", faqs),
  ]);

  /* Explicit type: without it the array widens to a union and `href` stops
     existing on the members that omit it. */
  const details: {
    icon: LucideIcon;
    label: string;
    value: string;
    href?: string;
    /* A country's phone, shown under its address so each location reads as
       one block rather than three addresses followed by three numbers. */
    phone?: { value: string; href: string };
  }[] = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    /* Just the country. The "· Operating Location" / "· Mailing Address"
       qualifier is off the page at the client’s request — `kind` stays in
       site.ts, since the legal pages still have to state which is which. */
    ...site.offices.map((o) => ({
      icon: MapPin,
      label: o.label,
      value: `${o.line1}, ${o.line2}`,
      phone: { value: o.phone, href: `tel:${o.phoneHref}` },
    })),
    { icon: Clock, label: "Availability", value: site.hours },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema }}
      />
      {/* Two columns from the top, so nothing sits empty beside the heading:
          words and contact details on the left, the form on the right. On a
          phone they stack as heading, form, details. */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 font-label text-[0.6875rem] tracking-wide text-fg-faint">
              <li>
                <Link href="/" className="transition-colors duration-300 hover:text-accent">Home</Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="size-3 text-fg-faint" />
                <span className="text-accent">Contact</span>
              </li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-14">
            <div className="lg:col-start-1">
              <span className="eyebrow">Contact Onyxera Tech</span>
              <h1 className="mt-5 text-[clamp(2.25rem,4.2vw,3.25rem)] text-fg">
                Let&rsquo;s Build Something That Works
                <span className="accent-text"> for Your Business</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-fg-muted">
                Have a new project in mind, a business system that needs improving or a digital challenge you are not sure how to solve? Contact Onyxera Tech to discuss your goals and explore a practical way forward.
              </p>
              <p className="mt-4 leading-relaxed text-fg-muted">
                From software development and ERP or CRM implementation to AI automation, search visibility, digital marketing and cybersecurity, our connected expertise helps you identify the right starting point. You do not need a complete brief or know which technology you need before getting in touch.
              </p>
            </div>

            <Reveal className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <h2 className="font-display text-2xl text-fg md:text-3xl">Tell Us About Your Project</h2>
              <p className="mt-3 mb-7 leading-relaxed text-fg-muted">
                Share a little about your business, what you want to achieve and the challenges you are facing. The more context you can provide, the easier it is for our team to understand your requirements and discuss the next steps.
              </p>
              <ContactForm />
            </Reveal>

          {/* direct details — the only sidebar card; the page stays deliberately plain */}
          <Reveal delay={90} className="lg:col-start-1">
            <h2 className="font-display text-2xl text-fg md:text-3xl">Get in Touch With Our Team</h2>
            <p className="mt-3 mb-7 leading-relaxed text-fg-muted">
              Prefer to speak with us directly? Use our published email or regional contact details to discuss your project, ask about our services or arrange a conversation.
            </p>
            <div className="card p-7 md:p-8">
              <ul className="space-y-5">
                {details.map((d) => (
                  <li key={d.label} className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-line-strong bg-glass text-accent">
                      <d.icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-label text-[0.625rem] tracking-[0.14em] text-fg-faint uppercase">
                        {d.label}
                      </span>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="mt-1 block text-sm text-fg-body transition-colors duration-300 hover:text-accent"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <span className="mt-1 block text-sm text-fg-body">{d.value}</span>
                      )}
                      {d.phone && (
                        <a
                          href={d.phone.href}
                          className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-fg-body transition-colors duration-300 hover:text-accent"
                        >
                          <Phone aria-hidden="true" className="size-3.5 text-accent" strokeWidth={1.7} />
                          {d.phone.value}
                        </a>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeading
            title={heading("What Happens After", "You Contact Us?")}
            introWide
            intro="We aim to make the first conversation straightforward and useful, with a focus on understanding your business rather than recommending technology before we know what you need."
          />
          <Cards items={nextSteps} />
        </div>
      </section>

      <FaqSection faqs={faqs} title={heading("Frequently Asked", "Questions")} intro="" />

      <div className="shell pb-20 text-center">
        <p className="mx-auto max-w-3xl leading-relaxed text-fg-muted [&_a]:text-(--accent-text) [&_a]:underline [&_a]:underline-offset-4">
          {withLinks("Want to learn more before getting in touch? Explore [our services](/services), read [about Onyxera Tech](/about) or view our [project portfolio](/our-portfolio).")}
        </p>
      </div>
    </>
  );
}
