import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Firebase Hosting serves static files only, so the whole site is
     pre-rendered to `out/`. */
  /* `next dev` has no Firebase, so it does the /blog/<category>/<slug> rewrite itself. A
     static export does not allow rewrites, hence one or the other. */
  ...(process.env.NODE_ENV === "development"
    ? { rewrites: async () => [
        { source: "/blog/:slug", destination: "/blog/view" },
        { source: "/blog/:category/:slug", destination: "/blog/view" },
      ] }
    : { output: "export" as const }),
  experimental: {
    /* The site is entirely static; a single worker keeps the build well
       inside memory limits on constrained machines. */
    cpus: 1,
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
