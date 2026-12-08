import type { Metadata } from "next";
import { PostView } from "@/components/blog/PostView";

export const metadata: Metadata = {
  title: "Blog",
  description: "An article from Onyxera Tech.",
};

export default function Page() {
  return <PostView />;
}
