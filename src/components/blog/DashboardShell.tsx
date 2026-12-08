"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { getAuth, logout, type AuthData } from "@/lib/auth";

const TABS = [
  { label: "Blog Posts", href: "/dashboard" },
  { label: "Categories", href: "/dashboard/categories" },
];

/** Shared frame for the dashboard pages: sign-in check, heading, tabs and log out. */
export function DashboardShell({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [auth, setAuth] = useState<AuthData | null>(null);

  useEffect(() => {
    const current = getAuth();
    if (!current) router.replace("/login");
    else setAuth(current);
  }, [router]);

  async function onLogout() {
    await logout();
    router.replace("/login");
  }

  if (!auth) return <div className="h-[60vh]" />;

  const active = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" || pathname === "/dashboard/" : pathname.startsWith(href);

  return (
    <section className="bg-glass py-12 lg:py-16">
      <div className="shell">
        <div className="px-4 xl:px-0">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-sans text-[14px] font-semibold uppercase tracking-wide text-accent">Dashboard</p>
              <h1 className="mt-1 text-[28px] leading-[1.2] lg:text-[36px]">{title}</h1>
              <p className="mt-1 font-sans text-[14px] text-fg-faint">
                Signed in as {auth.user.fullName} ({auth.user.email})
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {actions}
              <button type="button" onClick={onLogout} className="btn btn-secondary inline-flex items-center gap-2">
                <LogOut size={16} /> Log out
              </button>
            </div>
          </div>

          <nav aria-label="Dashboard sections" className="mt-8 flex gap-1 overflow-x-auto overflow-y-hidden [scrollbar-width:none] border-b border-line-strong">
            {TABS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                aria-current={active(t.href) ? "page" : undefined}
                className={`-mb-px whitespace-nowrap border-b-2 px-4 py-3 font-sans text-[14px] font-semibold transition-colors ${
                  active(t.href) ? "border-accent text-accent" : "border-transparent text-fg hover:text-accent"
                }`}
              >
                {t.label}
              </Link>
            ))}
          </nav>

          {children}
        </div>
      </div>
    </section>
  );
}

/** Green "saved" / red "error" banners used across the dashboard pages. */
export function Notice({ kind, children }: { kind: "ok" | "error"; children: ReactNode }) {
  return kind === "ok" ? (
    <p className="mt-6 rounded-[6px] bg-[#ecfdf5] px-4 py-3 font-sans text-[14px] text-[#047857]">{children}</p>
  ) : (
    <p role="alert" className="mt-6 rounded-[6px] bg-[#fef2f2] px-4 py-3 font-sans text-[14px] text-[#b91c1c]">
      {children}
    </p>
  );
}
