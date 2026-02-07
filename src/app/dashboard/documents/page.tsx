import { DocumentVault } from "@/components/dashboard/document-vault";

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Document Vault</h1>
        <p className="mt-1 text-muted-foreground">
          Securely store and manage your compliance documents.
        </p>
      </div>
      <DocumentVault />
    </div>
  );
}
