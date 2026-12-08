import type { ReactNode } from "react";

/* Clears the fixed header; `blog-admin` squares off the buttons. */
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="blog-admin pt-20">{children}</div>;
}
