import type { Metadata } from "next";
import { LoginForm } from "@/components/blog/LoginForm";

export const metadata: Metadata = {
  title: "Blog login",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="shell pt-32 pb-20 md:pt-40">
      <LoginForm />
    </div>
  );
}
