import {
  ClipboardList,
  Compass,
  Handshake,
  MessagesSquare,
  Ruler,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/**
 * Real clients, with logo files served from `public/clients/`.
 *
 * The artwork was supplied via webappconsulting.com.au and is stored locally
 * rather than hot-linked. Each mark is the client's own trade mark — see the
 * note in the README about confirming display permission.
 */
export const clients: { name: string; logo: string }[] = [
  { name: "Greyhound Racing SA", logo: "/clients/grsa.webp" },
  { name: "Toyota Dealers", logo: "/clients/toyota-dealers.webp" },
  { name: "Nebula IMS", logo: "/clients/nebula-ims.webp" },
  { name: "Master Plumbers", logo: "/clients/master-plumbers.webp" },
  { name: "Aussies Discount Chemist", logo: "/clients/aussie-discount-chemist.webp" },
  { name: "Esena Energy", logo: "/clients/esena-energy.webp" },
  { name: "Master Builders", logo: "/clients/master-builders.webp" },
  { name: "Department of Education SA", logo: "/clients/dept-of-edu-sa.webp" },
];

/* The four figures the client supplies, and the only four anywhere on the site.
   This list previously read "11 yrs" and "18 specialists", neither of which the
   brief supports — it says 10+ years and 20+ specialists. Nothing imports this
   export today (the hero and the about page each carry their own copy), so it is
   corrected rather than left to contradict them. */
export const agencyStats = [
  { value: "10", suffix: "+", label: "Years in business" },
  { value: "140", suffix: "+", label: "Projects delivered" },
  { value: "94", suffix: "%", label: "Clients who return" },
  { value: "20", suffix: "+", label: "Specialists on the team" },
];

/**
 * "The Standards Behind Our Work" — the client's own six, in the brief's order
 * and wording. The previous set was written here rather than supplied, and it
 * carried specifics the brief does not ("the first week", "eighteen months",
 * "two-week sprints"), so it is replaced outright rather than edited around.
 * Only the icons are ours: the brief supplies no imagery.
 */
export const principles: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Compass,
    title: "Strategy Before Execution",
    body: "We understand your business, audience, existing systems and goals before recommending technology or starting a campaign. Every project begins with a clear reason for doing the work.",
  },
  {
    icon: Ruler,
    title: "Keep the Solution Simple",
    body: "We avoid unnecessary features, tools and complexity. Our recommendations focus on what solves the problem today while leaving room for the business to grow tomorrow.",
  },
  {
    icon: MessagesSquare,
    title: "Work Directly with the Experts",
    body: "Speak with the people planning and delivering your project. Development, automation, marketing and security expertise are connected so decisions are made with the wider business impact in mind.",
  },
  {
    icon: ClipboardList,
    title: "Clear Communication and Progress",
    body: "You know what is being worked on, what has been delivered and what comes next. We explain technical decisions in practical terms and keep priorities visible throughout the engagement.",
  },
  {
    icon: ShieldCheck,
    title: "You Own What We Build",
    body: "Your website, software, accounts, data and digital assets remain yours. We work towards a clear handover so you can understand, operate and continue developing the solution.",
  },
  {
    icon: Handshake,
    title: "Recommendations That Put Your Business First",
    body: "If a simpler solution works, we will recommend it. If a service is unnecessary, we will tell you. The objective is to make the right decision for your business, not to sell more work.",
  },
];

/**
 * "From Idea to Execution" — the home page's four steps, in the brief's wording.
 *
 * The old set invented its own stages *and* their durations ("30 min", "3–5
 * days", "Final 2 weeks"); none of those commitments appear in the brief, and
 * a timeframe published on the home page is a promise, so they are gone rather
 * than reworded. `ProcessSteps` requires a `duration` chip, so it carries the
 * step's position — which the brief does give — instead of a made-up figure.
 *
 * The About page tells the same four steps as `deliveryProcess`. They are kept
 * as two lists on purpose: the pages are briefed separately, and one editing
 * the other's copy from a distance is the kind of surprise that survives review.
 */
export const engagementSteps = [
  {
    title: "Understand",
    body: "We review your business goals, audience, current technology, challenges and priorities. Together, we identify what needs to be solved and how success should be measured.",
    duration: "Step 01",
  },
  {
    title: "Plan",
    body: "We recommend the approach, define the project scope, agree deliverables and outline realistic timelines and dependencies. You get a clear path forward before implementation begins.",
    duration: "Step 02",
  },
  {
    title: "Build & Execute",
    body: "Our specialists design, develop, integrate, automate or optimise the agreed solution. We test the work, communicate progress and make adjustments as requirements become clearer.",
    duration: "Step 03",
  },
  {
    title: "Launch & Grow",
    body: "We prepare the solution for launch, review performance and provide the agreed handover and ongoing support. We use results and feedback to identify further improvements.",
    duration: "Step 04",
  },
];

/**
 * The /services FAQ — not home page content, so the home brief leaves it
 * alone. One entry has been deleted rather than reworded: it asked "Do you
 * work with companies outside the US?" and answered that "roughly 40% of our
 * clients are in Europe, the UK and Australia". The percentage is supplied by
 * no document, and the question framed Onyxera as a US business — it is an
 * Australian one, and the US address is a mailing address only. Writing a
 * replacement would have meant inventing a second set of figures.
 *
 * Three of the four below still carry commitments no document supports —
 * capacity "within two to four weeks", fixing a missed phase "at our cost",
 * exiting "at any phase boundary with no penalty", and a team of "two to four
 * specialists". They are flagged for whoever owns /services rather than
 * rewritten from here.
 */
/* The six the client supplies for the services page, in their order and
   their wording. These replace ten shorter questions written in-house;
   this list is read on /services and nowhere else. */
export const generalFaqs = [
  {
    q: "Can you work with the systems we already have, or do we need to replace everything?",
    a: "We start with what already works, identify the gaps between systems, then improve, integrate or replace only what creates measurable operational problems for your business right now.",
  },
  {
    q: "What happens if our website needs rebuilding but we cannot afford to lose existing search visibility?",
    a: "We map existing URLs, rankings and content before development, then plan redirects, technical structure and migration carefully so the new [digital solution](/our-portfolio/snowads) protects valuable search equity throughout.",
  },
  {
    q: "How do we know whether automation will actually save our team time?",
    a: "We examine the current process, people involved, frequency, errors and costs, then prioritise workflows where automation can remove repetitive work without creating unnecessary technical complexity for you.",
  },
  {
    q: "Can you connect our website, CRM, ERP and other business systems?",
    a: "We can connect existing systems where practical, using APIs, integrations or custom development, while designing the workflow around your actual data, permissions and operational requirements across teams.",
  },
  {
    q: "How do you decide whether we need a website, web application, CRM or custom software?",
    a: "We begin with the business problem, users, workflows and data requirements, then recommend the simplest technology that solves it effectively without creating unnecessary development or maintenance complexity.",
  },
  {
    q: "Can security be considered before we launch a new digital product?",
    a: "Yes. [Security](/services/cybersecurity-data-protection) can be considered during planning and development, with access controls, application testing and infrastructure reviews helping identify risks before they become expensive problems for you.",
  },
];

/* The contact form's "What do you need?" list: the six services first, under
   the navigation's own names, then the four platforms, so someone who came for
   GoHighLevel or Odoo can say so instead of settling for "Not sure yet". */
export const contactReasons = [
  "Software & App Development",
  "ERP, CRM & Business Systems",
  "AI & Automation",
  "SEO & Search Visibility",
  "Digital Marketing & Growth",
  "Cybersecurity & Data Protection",
  "GoHighLevel (GHL)",
  "Odoo Business Systems",
  "Frappe / ERPNext",
  "Shopify Solutions",
  "Not sure yet",
];

/* ------------------------------------------------------------------ */
/* About page                                                          */
/* ------------------------------------------------------------------ */

/* The four content-card figures from the About brief, and the only four on the
   page. Same numbers as `agencyStats` above — the two lists are kept apart
   because the pages are briefed separately, not because the figures differ. */
export const aboutStats = [
  { value: "10+", label: "Years in business" },
  { value: "140+", label: "Projects delivered" },
  { value: "94%", label: "Clients who return" },
  { value: "20+", label: "Specialists on the team" },
];

/**
 * Real client work, supplied by the client — names, quotes and project scope
 * all come from the brief rather than being written here.
 */
export const clientStories: {
  client: string;
  project: string;
  quote: string;
  /** The client’s own mark, square-cropped. Brief: "use its original image". */
  logo: string;
}[] = [
  {
    client: "Greyhound Racing SA",
    logo: "/clients/grsa.webp",
    project: "Content Management & Digital Solutions",
    quote:
      "Onyxera helped us improve how our content and digital systems were managed, giving our team a more reliable way to keep everything organised and up to date.",
  },
  {
    client: "Toyota Dealers",
    logo: "/clients/toyota-dealers.webp",
    project: "Website Design & Lead Generation",
    quote:
      "The landing pages gave our marketing team a much stronger way to turn campaigns into enquiries. The experience was simple, focused and built around conversion.",
  },
  {
    client: "Nebula IMS",
    logo: "/clients/nebula-ims.webp",
    project: "SaaS Platform Development & Support",
    quote:
      "Onyxera helped us build and support a SaaS platform around our business needs, giving us the technology foundation to operate more efficiently as the product evolved.",
  },
  {
    client: "Master Plumbers South Australia",
    logo: "/clients/master-plumbers.webp",
    project: "ERP & Business Management Solution",
    quote:
      "The new ERP brought customer management, HR and project management into one connected system, making it much easier to manage the business.",
  },
  {
    client: "Aussies Discount Chemist",
    logo: "/clients/aussie-discount-chemist.webp",
    project: "Web Platform & Content Management",
    quote:
      "Having our website and content management brought together in one platform made the whole system easier to manage and maintain.",
  },
  {
    client: "Esena Energy",
    logo: "/clients/esena-energy.webp",
    project: "Business Management Platform",
    quote:
      "Consolidating seven separate applications into one business management platform gave us a much simpler and more efficient way to run our operations.",
  },
];

/** The questions the home page answers, straight from the brief. */
export const homeFaqs = [
  {
    q: "Can you build a web application around our existing business processes?",
    a: "Yes. We review the way your team currently works, the systems you rely on and the problems you need to solve. We can then design and develop a custom web application, portal or dashboard that integrates with suitable existing tools and supports your workflows.",
  },
  {
    q: "Can you redesign our website without starting everything from scratch?",
    a: "Yes. We first assess your existing website, content, performance and technical setup. Where parts of the site are already working well, we can retain them and focus the redesign on improvements to usability, accessibility, performance, content structure and conversion opportunities.",
  },
  {
    q: "How long does it take to see results from SEO?",
    a: "SEO is a long-term investment. Technical improvements can be visible earlier, but meaningful changes in rankings, qualified traffic and enquiries depend on the website's starting point, competition and the work required. We set realistic expectations and monitor progress rather than promising specific rankings.",
  },
  {
    q: "Can you manage both Google Ads and Meta Ads for our business?",
    a: "Yes. We can plan, launch and optimise campaigns across Google and Meta, including audience strategy, creative, tracking and landing page recommendations. We focus on qualified leads and business outcomes, not clicks alone.",
  },
  {
    q: "What parts of our business can you automate?",
    a: "Common opportunities include lead capture, CRM updates, follow-ups, reporting, approvals, document processing and moving information between tools. We assess the process, its frequency and the potential value before recommending an automation approach.",
  },
  {
    q: "How do we know if our website or business systems are secure?",
    a: "We review the relevant applications, infrastructure, configurations and access controls within an agreed scope. Security assessments and authorised testing can identify weaknesses and help prioritise fixes. No system is completely risk-free, so ongoing reviews are important.",
  },
  {
    q: "Can you implement ERP and CRM systems without replacing our existing software?",
    a: "In many cases, yes. We review the current systems, data and integrations before recommending a solution. Where it makes sense, we connect existing tools, migrate relevant data or introduce new ERP or CRM functionality in stages rather than replacing everything at once.",
  },
  {
    q: "Do you provide support after a project goes live?",
    a: "Yes. Ongoing support depends on the scope of your engagement. We can help monitor performance, maintain integrations, resolve issues and plan improvements after launch, with clear responsibilities and support arrangements agreed in advance.",
  },
];
