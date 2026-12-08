import type { Metadata } from "next";
import { CategoriesDashboard } from "@/components/blog/CategoriesDashboard";

export const metadata: Metadata = {
  title: "Blog categories",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CategoriesDashboard />;
}
