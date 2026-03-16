import { Button } from "@/components/ui/button";
import { DocumentList } from "@/components/documents/document-list";

export default function DocumentsPage() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Documents</h1>
          <p className="mt-2 text-muted">Generate and download SSP / POA&amp;M outputs.</p>
        </div>
        <Button disabled>Generate SSP</Button>
      </div>
      <DocumentList />
    </section>
  );
}
