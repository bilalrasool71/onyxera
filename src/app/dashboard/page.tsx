import type { Metadata } from "next";
import { Dashboard } from "@/components/blog/Dashboard";

export const metadata: Metadata = {
  title: "Blog dashboard",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Dashboard />;
}
