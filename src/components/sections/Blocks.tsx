import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { withLinks } from "@/lib/prose";

/** An H2 whose closing words take the accent colour. */
export const heading = (lead: string, accent: string) => (
  <>
    {lead}
    <span className="accent-text"> {accent}</span>
  </>
);

/** A plain grid of titled cards, used by several sections below. */
export function Cards({
  items,
  columns = "md:grid-cols-2 lg:grid-cols-3",
}: {
  items: { title: string; body: string; href?: string; cta?: string }[];
  columns?: string;
}) {
  return (
    <ul className={`mt-14 grid gap-4 ${columns}`}>
      {items.map((item, i) => (
        <Reveal key={item.title} as="li" delay={(i % 3) * 70} className="h-full">
          <div className="card card-hover flex h-full flex-col p-7">
            <h3 className="font-display text-lg text-fg md:text-xl">
              {item.href ? (
                <Link href={item.href} className="hover:text-accent">
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-body [&_a]:text-(--accent-text) [&_a]:underline [&_a]:underline-offset-4">
              {withLinks(item.body)}
            </p>
            {item.cta && item.href && (
              <p className="mt-auto pt-5 text-sm">
                <Link href={item.href} className="text-(--accent-text) underline underline-offset-4">
                  {item.cta}
                </Link>
              </p>
            )}
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

/** The closing line of a section, with its button. */
export function Closing({ text, href, label }: { text?: string; href?: string; label?: string }) {
  return (
    <Reveal>
      <div className="mt-10 flex flex-col items-center gap-5 text-center">
        {text && <p className="max-w-3xl leading-relaxed text-fg-muted">{text}</p>}
        {href && label && (
          <ButtonLink href={href} variant="white">
            {label}
          </ButtonLink>
        )}
      </div>
    </Reveal>
  );
}
