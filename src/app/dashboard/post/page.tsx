import type { Metadata } from "next";
import { PostEditPage } from "@/components/blog/PostEditPage";

export const metadata: Metadata = {
  title: "Write a post",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PostEditPage />;
}
