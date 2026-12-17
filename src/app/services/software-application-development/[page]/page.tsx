import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPage, docMetadata } from "@/components/sections/DocPage";
import { docPages } from "@/lib/data/doc-pages";

const children = docPages.filter((p) => p.path.startsWith("/services/software-application-development/"));

export const dynamicParams = false;

export function generateStaticParams() {
  return children.map((p) => ({ page: p.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const data = children.find((p) => p.key === page);
  return data ? docMetadata(data) : {};
}

export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const data = children.find((p) => p.key === page);
  if (!data) notFound();
  return <DocPage page={data} />;
}
