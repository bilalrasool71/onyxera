import { DocPage, docMetadata } from "@/components/sections/DocPage";
import { docPage } from "@/lib/data/doc-pages";

const page = docPage("marketing");

export const metadata = docMetadata(page);

export default function Page() {
  return <DocPage page={page} />;
}
