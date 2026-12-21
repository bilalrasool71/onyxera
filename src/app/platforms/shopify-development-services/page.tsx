import { CaseDocPage, caseDocMetadata } from "@/components/sections/CaseDocPage";
import { caseDocs } from "@/lib/data/doc-cases";

const page = caseDocs.find((p) => p.path === "/platforms/shopify-development-services")!;

export const metadata = caseDocMetadata(page);

export default function Page() {
  return <CaseDocPage page={page} />;
}
