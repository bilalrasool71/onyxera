import type { Metadata } from "next";
import { preconnect } from "react-dom";
import { PostView } from "@/components/blog/PostView";
import { API_URL } from "@/lib/auth";
import { postUrl } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "An article from Onyxera Tech.",
};

/* Runs before the page's scripts: starts the request for this post at once and
   leaves it in window.__post for lib/blog.ts to pick up. */
const [head, tail] = postUrl("XSLUGX").split("XSLUGX");
const early =
  `(function(){try{var s=decodeURIComponent(location.pathname.split("/").filter(Boolean).pop()||"");` +
  `var u=${JSON.stringify(head)}+encodeURIComponent(s)+${JSON.stringify(tail)};` +
  `window.__post={url:u,res:fetch(u)};}catch(e){}})();`;

export default function Page() {
  /* Open the connections to the API and the image host early. */
  preconnect(API_URL);
  preconnect("https://res.cloudinary.com");
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: early }} />
      <PostView />
    </>
  );
}
