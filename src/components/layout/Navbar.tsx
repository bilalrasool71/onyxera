"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Boxes,
  Building2,
  ChevronDown,
  Code2,
  LayoutDashboard,
  Megaphone,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  X,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { services } from "@/lib/data/services";
import { mainNav, site } from "@/lib/site";
import { cn, numberWord } from "@/lib/utils";

/* One shape for every nav item. The active state is that same pill with a
   soft blue tint and blue text — no outline, so it never competes with the
   blue "Start a project" CTA sitting next to it. */
const NAV_PILL =
  "flex items-center gap-1.5 rounded-[5px] px-3 py-2 text-sm font-medium whitespace-nowrap xl:px-4 transition-colors duration-300";
const NAV_ACTIVE = "bg-blue-400/12 text-accent";
const NAV_IDLE = "text-fg-body hover:bg-glass hover:text-fg";

const SERVICES_MENU_ID = "services-menu";
const PLATFORMS_MENU_ID = "platforms-menu";

/** The two header dropdowns. Only one can be open at a time. */
type MenuKey = "services" | "platforms";

/* Pages in the services panel that are not services: lead funnels, kept out
   of `services` so they do not appear in the footer, the sitemap's service
   routes or the "Compare all five" count. They fill the cells after the five
   services in the two-column grid. */
const ALL_FUNNEL_LINKS = [
  {
    href: "/automation-solutions",
    navLabel: "Automation Funnel",
    tagline: "Capture, qualify and follow up on autopilot",
    icon: Bot,
  },
];

/* The pages under each group. Listed by hand: importing their copy here would
   ship all of it with every page. */
const SOFTWARE_PAGES = [
  ["web-development", "Web Development"],
  ["mobile-app-development", "Mobile App Development"],
  ["custom-software-development", "Custom Software Development"],
  ["ecommerce-development", "Ecommerce Development"],
  ["api-software-integration", "API & Software Integration"],
].map(([slug, label]) => ({ href: `/services/software-application-development/${slug}`, label }));
const ERP_PAGES = [
  ["erp-implementation", "ERP Implementation"],
  ["odoo-erp", "Odoo ERP"],
  ["frappe-erpnext", "Frappe ERPNext"],
  ["crm-solutions", "CRM Solutions"],
  ["gohighlevel", "GoHighLevel"],
  ["business-management-systems", "Business Management Systems"],
].map(([slug, label]) => ({ href: `/services/erp-crm-business-systems/${slug}`, label }));
const AI_PAGES = [
  ["ai-automation", "AI Automation"],
  ["business-process-automation", "Business Process Automation"],
  ["rpa", "RPA"],
  ["workflow-automation", "Workflow Automation"],
  ["system-integration", "System Integration"],
  ["customer-engagement-automation", "Customer Engagement Automation"],
].map(([slug, label]) => ({ href: `/services/ai-automation-integration/${slug}`, label }));

const SEO_PAGES = [
  ["technical-seo", "Technical SEO"],
  ["on-page-seo", "On-Page SEO"],
  ["off-page-seo", "Off-Page SEO"],
  ["local-seo", "Local SEO"],
  ["ecommerce-seo", "Ecommerce SEO"],
  ["ai-seo-aeo-geo", "AI SEO (AEO & GEO)"],
  ["international-seo", "International SEO"],
].map(([slug, label]) => ({ href: `/services/seo-search-visibility/${slug}`, label }));
const MARKETING_PAGES = [
  ["paid-advertising", "Paid Advertising"],
  ["social-media-marketing", "Social Media Marketing"],
  ["content-marketing", "Content Marketing"],
  ["email-sms-marketing", "Email & SMS Marketing"],
  ["conversion-rate-optimization", "Conversion Rate Optimization"],
  ["performance-marketing", "Performance Marketing"],
].map(([slug, label]) => ({ href: `/services/digital-marketing-growth/${slug}`, label }));
const SECURITY_PAGES = [
  ["security-assessment", "Security Assessment"],
  ["penetration-testing", "Penetration Testing"],
  ["application-security", "Application Security"],
  ["cloud-security", "Cloud Security"],
  ["identity-access-management", "Identity & Access Management"],
  ["governance-compliance", "Governance & Compliance"],
  ["monitoring-incident-response", "Monitoring & Incident Response"],
].map(([slug, label]) => ({ href: `/services/cybersecurity-data-protection/${slug}`, label }));

const serviceItem = (slug: string) => {
  const s = services.find((x) => x.slug === slug)!;
  return { key: s.slug, href: `/services/${s.slug}`, navLabel: s.navLabel, tagline: s.tagline, icon: s.icon };
};

/* The services panel, in the order of the client's document. ERP has pages of
   its own but no entry in `services`, so it is written out here. */
const MENU_SERVICES = [
  { ...serviceItem("software-application-development"), pages: SOFTWARE_PAGES },
  {
    key: "erp-crm-business-systems",
    href: "/services/erp-crm-business-systems",
    navLabel: "ERP, CRM & Business Systems",
    tagline: "Sales, finance and operations connected",
    icon: Boxes,
    pages: ERP_PAGES,
  },
  { ...serviceItem("ai-automation-integration"), pages: AI_PAGES },
  { ...serviceItem("seo-search-visibility"), pages: SEO_PAGES },
  { ...serviceItem("digital-marketing-growth"), pages: MARKETING_PAGES },
  { ...serviceItem("cybersecurity-data-protection"), pages: SECURITY_PAGES },
];

/* Hidden for now at the client's request. The page itself stays live and
   reachable — it just does not appear in the services panel or the mobile
   menu. Set this back to true to list it again; nothing else changes. */
const SHOW_FUNNEL_LINKS = false;

const FUNNEL_LINKS: typeof ALL_FUNNEL_LINKS = SHOW_FUNNEL_LINKS ? ALL_FUNNEL_LINKS : [];

/* A labelled group under the services in the same panel. Also not services:
   the platforms we implement and build on. */
const PLATFORMS_LABEL = "Platforms";
const ALL_PLATFORM_LINKS = [
  {
    href: "/platforms/gohighlevel",
    navLabel: "GoHighLevel (GHL)",
    tagline: "CRM and automation built around your business",
    icon: LayoutDashboard,
  },
  {
    href: "/platforms/odoo-erp",
    navLabel: "Odoo Business Systems",
    tagline: "Sales, inventory and accounting in one place",
    icon: Boxes,
  },
  {
    href: "/platforms/frappe-erpnext",
    navLabel: "Frappe / ERPNext",
    tagline: "Open source ERP, tailored to how you work",
    icon: Building2,
  },
  {
    href: "/platforms/shopify-development-services",
    navLabel: "Shopify Solutions",
    tagline: "Stores designed, built and optimised to sell",
    icon: ShoppingBag,
  },
  {
    href: "/cybersecurity-solutions",
    navLabel: "Cyber Security",
    tagline: "Protect your systems, data and people",
    icon: ShieldCheck,
  },
  {
    href: "/custom-development-solutions",
    navLabel: "Development Solutions",
    tagline: "Software and systems built around your business",
    icon: Code2,
  },
  {
    href: "/digital-marketing-services",
    navLabel: "Digital Marketing",
    tagline: "Campaigns, content and ads that bring in leads",
    icon: Megaphone,
  },
  {
    href: "/seo-services",
    navLabel: "SEO Services",
    tagline: "Be found on Google, AI search and beyond",
    icon: Search,
  },
  /* Hidden from the services panel (SHOW_FUNNEL_LINKS above) but listed
     here at the client's request. */
  {
    href: "/automation-solutions",
    navLabel: "Automation Funnel",
    tagline: "Capture, qualify and follow up on autopilot",
    icon: Bot,
  },
];

/* Hidden for now at the client's request: the five platforms that have a
   service page of their own. Each page stays live and is linked from its
   service page ("Want the quick overview?" under What we do) — it simply does
   not appear in this menu. Set this back to true to list them again; nothing
   else changes. */
const SHOW_SERVICE_PLATFORM_LINKS = false;

const SERVICE_PLATFORM_HREFS = [
  "/cybersecurity-solutions",
  "/custom-development-solutions",
  "/digital-marketing-services",
  "/seo-services",
  "/automation-solutions",
];

const PLATFORM_LINKS = SHOW_SERVICE_PLATFORM_LINKS
  ? ALL_PLATFORM_LINKS
  : ALL_PLATFORM_LINKS.filter((p) => !SERVICE_PLATFORM_HREFS.includes(p.href));

/* Everything the browser would put in the tab order. Used to cycle focus while
   the mobile panel is open; `tabindex="-1"` entries are dropped afterwards. */
const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]",
].join(",");

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  /** Which service shows its pages in the mobile menu. */
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  /* Which header dropdown is open, if any. One value rather than a flag per
     menu: opening either must close the other, and a single piece of state
     makes that impossible to get wrong. */
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  /* Distinguishes "the menu just closed" from the first render, so focus is
     only ever handed back to the trigger that opened it. */
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Reset transient UI whenever the route changes. */
  useEffect(() => {
    setMenuOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* Move focus into the panel when it opens and hand it back to the trigger
     when it closes — otherwise focus is left on a button the panel now covers,
     or lost to <body> entirely. One frame of delay because the panel is
     `visibility:hidden` until the class flip lands, and a hidden element
     cannot take focus. */
  useEffect(() => {
    if (menuOpen) {
      wasOpen.current = true;
      const id = requestAnimationFrame(() => panelRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      triggerRef.current?.focus();
    }
  }, [menuOpen]);

  /* Focus containment. The panel is a full-screen 98%-opaque overlay, so the
     page behind it must stay unreachable: tabbing cycles through the header
     controls that sit above the panel (logo, theme toggle, close) and the
     panel's own links, and nothing else. `aria-modal` does the equivalent for
     assistive tech. */
  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      /* Below `lg` only. If the viewport was resized past the breakpoint while
         the menu was open the panel is display:none — nothing to trap. */
      if (!panel || panel.getClientRects().length === 0) return;

      const items = [
        ...(headerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []),
        ...panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      ].filter(
        (el) =>
          el.tabIndex >= 0 &&
          /* Drops the desktop nav (display:none here) and the collapsed
             services panel, so the cycle matches what is on screen. */
          el.getClientRects().length > 0 &&
          getComputedStyle(el).visibility !== "hidden",
      );
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const inside =
        !!active &&
        (panel.contains(active) || !!headerRef.current?.contains(active));

      if (!inside) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const openDropdown = (key: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  /* The delay is what lets the pointer cross the gap between a trigger and its
     panel. Moving straight onto the other trigger opens that one, which
     cancels the timer — so the two never both appear. */
  const closeDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* The bar reads as its own surface at every scroll position — a hairline
          plus a faint wash even at the top, so it never dissolves into the
          hero behind it. Scrolling only deepens what is already there. */}
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "border-line-strong bg-bg/85 shadow-soft backdrop-blur-xl"
            : "border-line bg-bg/45 backdrop-blur-md",
        )}
      >
        {/* Brand hairline along the bottom edge, brightest under the centre. */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 -bottom-px h-px transition-opacity duration-300",
            "bg-[linear-gradient(90deg,transparent,var(--accent)_50%,transparent)]",
            scrolled ? "opacity-70" : "opacity-40",
          )}
        />
        {/* Named so a landmark list can tell this apart from the two labelled
            navs in the footer. */}
        <nav
          aria-label="Primary"
          className="shell flex h-[4.5rem] items-center justify-between gap-6 md:h-20"
        >
          <Link
            href="/"
            aria-label={`${site.name} home`}
            className="transition-opacity duration-300 hover:opacity-80"
          >
            <Logo size="lg" />
          </Link>

          {/* ---------- desktop ---------- */}
          <div className="hidden items-center gap-1 lg:flex">
            {/* Deliberately not `relative`: the panel positions against the
                fixed <header> so it can centre on the page gutter. Anchored to
                this trigger it ran 90px past the nav's right edge at 1024px. */}
            <div
              onMouseEnter={() => openDropdown("services")}
              onMouseLeave={closeDropdown}
              /* Tabbing out of the panel should close it, not leave it hanging
                 open behind the next focused element. */
              onBlur={(e) => {
                if (e.currentTarget.contains(e.relatedTarget as Node | null))
                  return;
                setOpenMenu((m) => (m === "services" ? null : m));
              }}
            >
              {/* A link, not a button. The panel below lists the five
                  services, but /services is a page in its own right and this
                  is the only thing on the header that points at it — as a
                  button it swallowed the click and the page was unreachable
                  from the navigation.

                  The panel still opens on hover, from the wrapper above, and
                  on focus for anyone arriving by keyboard: they land here, the
                  panel opens, and Tab walks into it. Enter follows the link,
                  which is what Enter on a link should do. */}
              <Link
                href="/services"
                onFocus={() => openDropdown("services")}
                aria-expanded={openMenu === "services"}
                aria-controls={SERVICES_MENU_ID}
                className={cn(
                  NAV_PILL,
                  isActive("/services") || openMenu === "services"
                    ? NAV_ACTIVE
                    : NAV_IDLE,
                )}
              >
                Services
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-200",
                    openMenu === "services" && "rotate-180",
                  )}
                />
              </Link>

              <div
                id={SERVICES_MENU_ID}
                aria-hidden={openMenu !== "services"}
                className={cn(
                  "pointer-events-none absolute inset-x-0 top-full transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  openMenu === "services"
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-2 opacity-0",
                )}
              >
                <div className="shell flex justify-center pt-3">
                  <div className="pointer-events-auto relative flex w-full max-w-[46rem] overflow-hidden rounded-[5px] border border-line-strong bg-surface shadow-lifted">
                    <div className="min-w-0 flex-1 p-2">
                      {/* auto-rows-fr so the rows share whatever height the
                        aside sets — otherwise the column ends in dead space. */}
                      <div className="grid h-full auto-rows-fr grid-cols-1 gap-1">
                        {MENU_SERVICES.map((s) => (
                          <div key={s.key} className="group/sub flex flex-col">
                            <Link
                              href={s.href}
                              className="group relative flex flex-1 items-center gap-3 rounded-[5px] border border-transparent p-3 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent-icon/50 hover:bg-glass"
                            >
                              <span className="grid size-9 shrink-0 place-items-center rounded-[5px] border border-line-strong bg-glass text-accent transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-accent-icon/60 group-hover:bg-blue-400/18">
                                <s.icon className="size-4" strokeWidth={1.75} />
                              </span>
                              <span className="min-w-0 flex-1 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                                <span className="flex items-center gap-1.5">
                                  <span className="font-display text-sm font-medium text-fg transition-colors duration-300 group-hover:text-accent-strong">
                                    {s.navLabel}
                                  </span>
                                  {s.pages ? (
                                  <ChevronDown aria-hidden="true" className="size-3.5 -rotate-90 text-accent" />
                                ) : (
                                  <ArrowUpRight
                                    aria-hidden="true"
                                    className="size-3.5 -translate-x-1 text-accent opacity-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100"
                                  />
                                )}
                                </span>
                                <span className="mt-0.5 block text-xs leading-snug text-fg-subtle">
                                  {s.tagline}
                                </span>
                              </span>
                            </Link>
                            {s.pages && (
                              /* Its pages, shown while the pointer or the
                                 keyboard is on this item. Only while the panel
                                 is open: `visible` on a child would otherwise
                                 show through the closed panel. */
                              <ul
                                className={cn(
                                  "invisible absolute inset-y-0 right-0 z-10 w-[15rem] border-l border-line bg-bg p-3 opacity-0 transition-all duration-200 before:absolute before:inset-y-0 before:right-full before:w-3 xl:w-[16rem]",
                                  openMenu === "services" &&
                                    "group-hover/sub:visible group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:opacity-100",
                                )}
                              >
                                <li aria-hidden="true" className="px-3 pt-2 pb-3">
                                  <span className="eyebrow eyebrow-plain">{s.navLabel}</span>
                                </li>
                                {s.pages.map((item) => (
                                  <li key={item.href}>
                                    <Link
                                      href={item.href}
                                      className="block rounded-[5px] px-3 py-2 text-[0.8125rem] text-fg-body transition-colors duration-200 hover:bg-glass hover:text-accent"
                                    >
                                      {item.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                        {FUNNEL_LINKS.map((f) => (
                        <Link
                          key={f.href}
                          href={f.href}
                          className="group relative flex items-center gap-3 rounded-[5px] border border-transparent p-3 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent-icon/50 hover:bg-glass"
                        >
                          <span className="grid size-9 shrink-0 place-items-center rounded-[5px] border border-line-strong bg-glass text-accent transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-accent-icon/60 group-hover:bg-blue-400/18">
                            <f.icon className="size-4" strokeWidth={1.75} />
                          </span>
                          <span className="min-w-0 flex-1 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                            <span className="flex items-center gap-1.5">
                              <span className="font-display text-sm font-medium text-fg transition-colors duration-300 group-hover:text-accent-strong">
                                {f.navLabel}
                              </span>
                              <ArrowUpRight
                                aria-hidden="true"
                                className="size-3.5 -translate-x-1 text-accent opacity-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100"
                              />
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-fg-subtle">
                              {f.tagline}
                            </span>
                          </span>
                        </Link>
                        ))}
                      </div>
                    </div>

                    {/* Anyone who cannot pick a service from this list does not
                      need a better list — they need a conversation. */}
                    <aside className="relative flex w-[15rem] shrink-0 overflow-hidden border-l border-line bg-bg p-5 xl:w-[16rem]">
                      {/* LogoMark is already role="presentation" aria-hidden. */}
                      <LogoMark className="pointer-events-none absolute -right-8 -bottom-9 size-28 opacity-[0.05]" />
                      <div className="relative flex h-full flex-col">
                        <span className="eyebrow eyebrow-plain">
                          Not sure which one?
                        </span>
                        <p className="mt-3 font-display text-[1.0625rem] leading-snug font-medium text-fg">
                          Describe the problem, not the service.
                        </p>
                        {/* /contact is a message form, not a booking widget —
                            so this promises a reply, not a slot in a calendar.
                            No price either: nothing can be quoted before the
                            scope is known. */}
                        <p className="mt-2 text-[0.8125rem] leading-relaxed text-fg-subtle">
                          A couple of lines is enough. The lead who would run
                          the work comes back with a recommendation, even if it
                          is not us.
                        </p>
                        <div className="mt-auto pt-4">
                          <ButtonLink href="/contact" className="w-full rounded-[5px]!">
                            Tell us the problem
                          </ButtonLink>
                          <div className="mt-3 flex flex-col gap-2">
                            <Link
                              href="/services"
                              className="group flex items-center justify-center gap-1.5 text-[0.8125rem] font-medium text-fg-muted transition-colors duration-300 hover:text-accent"
                            >
                              Compare all {numberWord(MENU_SERVICES.length)}
                              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                            {/* Real client work is the strongest thing on the
                                site — the menu should not be a dead end that
                                only offers a sales call. */}
                            <Link
                              href="/our-portfolio"
                              className="group flex items-center justify-center gap-1.5 text-[0.8125rem] font-medium text-fg-muted transition-colors duration-300 hover:text-accent"
                            >
                              See client results
                              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </aside>
                  </div>
                </div>
              </div>
            </div>

            {/* Platforms — its own menu beside Services. Same positioning
                trick: the panel is placed against the fixed <header>, not this
                trigger, so it can centre on the page gutter. */}
            <div
              onMouseEnter={() => openDropdown("platforms")}
              onMouseLeave={closeDropdown}
              onBlur={(e) => {
                if (e.currentTarget.contains(e.relatedTarget as Node | null))
                  return;
                setOpenMenu((m) => (m === "platforms" ? null : m));
              }}
            >
              {/* A link, not a button, now that /platforms is a page of its
                  own — the same treatment as Services above, and for the same
                  reason: as a button this swallowed the click and the index
                  was unreachable from the navigation.

                  The panel still opens on hover from the wrapper, and on focus
                  for anyone arriving by keyboard. */}
              <Link
                href="/platforms"
                onFocus={() => openDropdown("platforms")}
                aria-expanded={openMenu === "platforms"}
                aria-controls={PLATFORMS_MENU_ID}
                className={cn(
                  NAV_PILL,
                  isActive("/platforms") ||
                    PLATFORM_LINKS.some((f) => isActive(f.href)) ||
                    openMenu === "platforms"
                    ? NAV_ACTIVE
                    : NAV_IDLE,
                )}
              >
                {PLATFORMS_LABEL}
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-200",
                    openMenu === "platforms" && "rotate-180",
                  )}
                />
              </Link>

              <div
                id={PLATFORMS_MENU_ID}
                aria-hidden={openMenu !== "platforms"}
                className={cn(
                  "pointer-events-none absolute inset-x-0 top-full transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  openMenu === "platforms"
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-2 opacity-0",
                )}
              >
                <div className="shell flex justify-center pt-3">
                  {/* Built exactly like the services panel: the list on the
                      left, three across, and the same "not sure" aside on the
                      right, so the two dropdowns read as one set. */}
                  <div className="pointer-events-auto flex w-full max-w-[46rem] overflow-hidden rounded-[5px] border border-line-strong bg-surface shadow-lifted">
                    <div className="min-w-0 flex-1 p-2">
                      <div className="grid h-full auto-rows-fr grid-cols-1 gap-1">
                        {PLATFORM_LINKS.map((f) => (
                          <Link
                            key={f.href}
                            href={f.href}
                            className={cn(
                              "group relative flex items-center gap-3 rounded-[5px] border p-3 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent-icon/50 hover:bg-glass",
                              isActive(f.href) ? "border-transparent bg-glass" : "border-transparent",
                            )}
                          >
                            <span className="grid size-9 shrink-0 place-items-center rounded-[5px] border border-line-strong bg-glass text-accent transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-accent-icon/60 group-hover:bg-blue-400/18">
                              <f.icon className="size-4" strokeWidth={1.75} />
                            </span>
                            <span className="min-w-0 flex-1 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                              <span className="flex items-center gap-1.5">
                                <span className="font-display text-sm font-medium whitespace-nowrap text-fg transition-colors duration-300 group-hover:text-accent-strong">
                                  {f.navLabel}
                                </span>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="size-3.5 shrink-0 -translate-x-1 text-accent opacity-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100"
                                />
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-fg-subtle">
                                {f.tagline}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <aside className="relative flex w-[15rem] shrink-0 overflow-hidden border-l border-line bg-bg p-5 xl:w-[16rem]">
                      <LogoMark className="pointer-events-none absolute -right-8 -bottom-9 size-28 opacity-[0.05]" />
                      <div className="relative flex h-full flex-col">
                        <span className="eyebrow eyebrow-plain">
                          Not sure which platform?
                        </span>
                        <p className="mt-3 font-display text-[1.0625rem] leading-snug font-medium text-fg">
                          Tell us how your business runs.
                        </p>
                        <p className="mt-2 text-[0.8125rem] leading-relaxed text-fg-subtle">
                          A couple of lines is enough. We will recommend the
                          platform that fits, even if it is not one of these.
                        </p>
                        <div className="mt-auto pt-4">
                          <ButtonLink href="/contact" className="w-full rounded-[5px]!">
                            Get a recommendation
                          </ButtonLink>
                          <div className="mt-3 flex flex-col gap-2">
                            {/* The index for this panel. Without it /platforms
                                is reachable only by typing the URL. */}
                            <Link
                              href="/platforms"
                              className="group flex items-center justify-center gap-1.5 text-[0.8125rem] font-medium text-fg-muted transition-colors duration-300 hover:text-accent"
                            >
                              View all platforms
                              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                            <Link
                              href="/services"
                              className="group flex items-center justify-center gap-1.5 text-[0.8125rem] font-medium text-fg-muted transition-colors duration-300 hover:text-accent"
                            >
                              Compare our services
                              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                            <Link
                              href="/our-portfolio"
                              className="group flex items-center justify-center gap-1.5 text-[0.8125rem] font-medium text-fg-muted transition-colors duration-300 hover:text-accent"
                            >
                              See client results
                              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </aside>
                  </div>
                </div>
              </div>
            </div>

            {mainNav
              .filter((l) => l.href !== "/services")
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    NAV_PILL,
                    isActive(link.href) ? NAV_ACTIVE : NAV_IDLE,
                  )}
                >
                  {link.label}
                </Link>
              ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            <ButtonLink href="/contact" withArrow>
              Start a project
            </ButtonLink>
          </div>

          {/* ---------- mobile triggers ---------- */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-full border border-line-strong text-fg transition-colors duration-300 hover:border-accent-icon/50 hover:text-accent"
            >
              {menuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* ---------- mobile panel ---------- */}
      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        /* Only while it is actually on screen — a closed panel must not be
           telling assistive tech to ignore the rest of the page. */
        aria-modal={menuOpen || undefined}
        aria-label="Menu"
        /* Focus lands here on open so the dialog is announced before its
           contents; -1 keeps it out of the tab order itself. */
        tabIndex={-1}
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-bg/98 backdrop-blur-xl transition-[opacity,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none lg:hidden",
          /* `invisible` keeps the closed panel out of the tab order instead of
             leaving focusable links stranded behind a transparent overlay. */
          menuOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="shell flex-1 overflow-y-auto pt-28 pb-12">
          {/* `aria-modal` hides the header — and with it the X button — from
              assistive tech, so the dialog carries its own close. Kept out of
              the tab order because it is invisible: sighted keyboard users
              reach the real X in the header, which the trap includes. */}
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
            className="sr-only"
          >
            Close menu
          </button>

          <p className="eyebrow mb-5">Services</p>
          <div className="flex flex-col">
            {MENU_SERVICES.map((s, i) => (
              <div
                key={s.key}
                style={{
                  transitionDelay: menuOpen ? `${120 + i * 45}ms` : "0ms",
                }}
                className={cn(
                  "border-b border-line transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                )}
              >
                <div className="flex items-center">
                  <Link href={s.href} className="flex min-w-0 flex-1 items-center gap-4 py-4">
                    <s.icon className="size-5 shrink-0 text-accent-icon" strokeWidth={1.75} />
                    <span className="font-display text-lg font-medium text-fg">{s.navLabel}</span>
                  </Link>
                  <button
                    type="button"
                    aria-expanded={openGroup === s.key}
                    aria-label={`${s.navLabel} pages`}
                    onClick={() => setOpenGroup(openGroup === s.key ? null : s.key)}
                    className="grid size-11 shrink-0 place-items-center text-fg-faint"
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("size-5 transition-transform duration-200", openGroup === s.key && "rotate-180")}
                    />
                  </button>
                </div>
                {openGroup === s.key && (
                  <ul className="pb-3 pl-9">
                    {s.pages.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="block py-2 text-[0.9375rem] text-fg-body">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {FUNNEL_LINKS.map((f, i) => (
            <Link
              key={f.href}
              href={f.href}
              style={{
                transitionDelay: menuOpen ? `${120 + (MENU_SERVICES.length + i) * 45}ms` : "0ms",
              }}
              className={cn(
                "flex items-center gap-4 border-b border-line py-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0",
              )}
            >
              <f.icon
                className="size-5 shrink-0 text-accent-icon"
                strokeWidth={1.75}
              />
              <span className="font-display text-lg font-medium text-fg">
                {f.navLabel}
              </span>
              <ArrowUpRight className="ml-auto size-4 text-fg-faint" />
            </Link>
            ))}
          </div>

          <p className="eyebrow mt-10 mb-5">{PLATFORMS_LABEL}</p>
          <div className="flex flex-col">
            {PLATFORM_LINKS.map((f, i) => (
              <Link
                key={f.href}
                href={f.href}
                style={{
                  transitionDelay: menuOpen
                    ? `${120 + (services.length + FUNNEL_LINKS.length + i) * 45}ms`
                    : "0ms",
                }}
                className={cn(
                  "flex items-center gap-4 border-b border-line py-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0",
                )}
              >
                <f.icon
                  className="size-5 shrink-0 text-accent-icon"
                  strokeWidth={1.75}
                />
                <span className="font-display text-lg font-medium text-fg">
                  {f.navLabel}
                </span>
                <ArrowUpRight className="ml-auto size-4 text-fg-faint" />
              </Link>
            ))}
          </div>

          <p className="eyebrow mt-10 mb-5">Company</p>
          <div className="flex flex-col">
            {mainNav.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  transitionDelay: menuOpen ? `${420 + i * 45}ms` : "0ms",
                }}
                className={cn(
                  "border-b border-line py-4 font-display text-lg font-medium text-fg transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <ButtonLink
            href="/contact"
            size="lg"
            className="mt-10 w-full"
            withArrow
          >
            Start a project
          </ButtonLink>

          <a
            href={`mailto:${site.email}`}
            className="mt-6 block text-center text-sm text-fg-subtle transition-colors hover:text-accent"
          >
            {site.email}
          </a>
        </div>
      </div>
    </>
  );
}
