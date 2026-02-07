"use client";

import { useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  FileText,
  Trash2,
  Loader2,
  ShieldCheck,
  Download,
  FolderOpen,
} from "lucide-react";
import { toast } from "sonner";

// Document categories matching Indian compliance needs
const DOCUMENT_CATEGORIES = [
  { id: "pan", label: "PAN Card", folder: "pan" },
  { id: "aadhaar", label: "Aadhaar Card", folder: "aadhaar" },
  { id: "bank", label: "Bank Statements", folder: "bank-statements" },
  { id: "gst-invoices", label: "GST Invoices", folder: "gst-invoices" },
  { id: "other", label: "Other Documents", folder: "other" },
] as const;

interface UploadedFile {
  name: string;
  category: string;
  path: string;
  size: number;
  uploadedAt: string;
}

export function DocumentVault() {
  const [selectedCategory, setSelectedCategory] = useState<string>("pan");
  const [uploading, setUploading] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const supabase = createClient();

  const handleUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const fileList = e.target.files;
      if (!fileList || fileList.length === 0) return;

      setUploading(true);

      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          toast.error("Please log in to upload documents.");
          return;
        }

        const category = DOCUMENT_CATEGORIES.find(
          (c) => c.id === selectedCategory
        );
        if (!category) return;

        for (const file of Array.from(fileList)) {
          // Validate file size (max 10MB)
          if (file.size > 10 * 1024 * 1024) {
            toast.error(`${file.name} exceeds the 10MB limit.`);
            continue;
          }

          // Validate file type
          const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png",
            "image/webp",
          ];
          if (!allowedTypes.includes(file.type)) {
            toast.error(
              `${file.name}: Only PDF, JPG, PNG, and WebP files are allowed.`
            );
            continue;
          }

          const filePath = `${user.id}/${category.folder}/${Date.now()}-${file.name}`;

          const { error } = await supabase.storage
            .from("documents")
            .upload(filePath, file, {
              cacheControl: "3600",
              upsert: false,
            });

          if (error) {
            toast.error(`Failed to upload ${file.name}: ${error.message}`);
            continue;
          }

          // Add to local state
          setFiles((prev) => [
            ...prev,
            {
              name: file.name,
              category: category.label,
              path: filePath,
              size: file.size,
              uploadedAt: new Date().toLocaleDateString("en-IN"),
            },
          ]);

          toast.success(`${file.name} uploaded successfully!`);
        }
      } catch {
        toast.error("An unexpected error occurred during upload.");
      } finally {
        setUploading(false);
        // Reset file input
        e.target.value = "";
      }
    },
    [selectedCategory, supabase]
  );

  async function handleDelete(filePath: string, fileName: string) {
    const { error } = await supabase.storage
      .from("documents")
      .remove([filePath]);

    if (error) {
      toast.error(`Failed to delete: ${error.message}`);
      return;
    }

    setFiles((prev) => prev.filter((f) => f.path !== filePath));
    toast.success(`${fileName} deleted.`);
  }

  async function handleDownload(filePath: string, fileName: string) {
    const { data, error } = await supabase.storage
      .from("documents")
      .download(filePath);

    if (error) {
      toast.error(`Failed to download: ${error.message}`);
      return;
    }

    // Create download link
    const url = URL.createObjectURL(data);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  }

  function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <CardTitle className="text-lg">Secure Document Vault</CardTitle>
          </div>
          <CardDescription>
            Upload your compliance documents securely. Supported formats: PDF,
            JPG, PNG (max 10MB).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Category Selector */}
            <div className="space-y-2">
              <Label>Document Category</Label>
              <div className="flex flex-wrap gap-2">
                {DOCUMENT_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-lg border px-3 py-2 text-sm transition-colors ${
                      selectedCategory === cat.id
                        ? "border-blue-accent bg-blue-accent/10 text-blue-accent"
                        : "border-border hover:border-blue-accent/30 hover:bg-muted"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Upload Area */}
            <div className="relative">
              <label
                htmlFor="file-upload"
                className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border p-8 transition-colors hover:border-blue-accent/50 hover:bg-muted/50"
              >
                {uploading ? (
                  <Loader2 className="h-10 w-10 animate-spin text-blue-accent" />
                ) : (
                  <Upload className="h-10 w-10 text-muted-foreground" />
                )}
                <div className="text-center">
                  <p className="text-sm font-medium">
                    {uploading ? "Uploading..." : "Click to upload or drag & drop"}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    PDF, JPG, PNG, WebP up to 10MB
                  </p>
                </div>
              </label>
              <Input
                id="file-upload"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                multiple
                onChange={handleUpload}
                disabled={uploading}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FolderOpen className="h-5 w-5" />
            Your Documents
          </CardTitle>
          <CardDescription>
            {files.length === 0
              ? "No documents uploaded yet. Upload your first document above."
              : `${files.length} document${files.length > 1 ? "s" : ""} uploaded`}
          </CardDescription>
        </CardHeader>
        {files.length > 0 && (
          <CardContent>
            <div className="space-y-3">
              {files.map((file) => (
                <div
                  key={file.path}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-blue-accent" />
                    <div>
                      <p className="text-sm font-medium">{file.name}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="outline" className="text-[10px]">
                          {file.category}
                        </Badge>
                        <span>{formatFileSize(file.size)}</span>
                        <span>{file.uploadedAt}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDownload(file.path, file.name)}
                      className="h-8 w-8"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(file.path, file.name)}
                      className="h-8 w-8 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
