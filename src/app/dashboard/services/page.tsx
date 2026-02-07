"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Rocket,
  TrendingUp,
  CalendarCheck,
  CheckCircle,
  Upload,
  FileText,
  CreditCard,
  Building2,
  User,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

export default function ServicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">My Services</h1>
        <p className="mt-1 text-muted-foreground">
          Choose your compliance box and manage your active services.
        </p>
      </div>

      <Tabs defaultValue="startup" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="startup" className="gap-2">
            <Rocket className="h-4 w-4" />
            <span className="hidden sm:inline">Startup Box</span>
            <span className="sm:hidden">Startup</span>
          </TabsTrigger>
          <TabsTrigger value="growth" className="gap-2">
            <TrendingUp className="h-4 w-4" />
            <span className="hidden sm:inline">Growth Box</span>
            <span className="sm:hidden">Growth</span>
          </TabsTrigger>
          <TabsTrigger value="annual" className="gap-2">
            <CalendarCheck className="h-4 w-4" />
            <span className="hidden sm:inline">Annual Box</span>
            <span className="sm:hidden">Annual</span>
          </TabsTrigger>
        </TabsList>

        {/* STARTUP BOX */}
        <TabsContent value="startup">
          <StartupBox />
        </TabsContent>

        {/* GROWTH BOX */}
        <TabsContent value="growth">
          <GrowthBox />
        </TabsContent>

        {/* ANNUAL BOX */}
        <TabsContent value="annual">
          <AnnualBox />
        </TabsContent>
      </Tabs>
    </div>
  );
}

/* ===== STARTUP BOX ===== */
function StartupBox() {
  const [panNumber, setPanNumber] = useState("");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [gstRequired, setGstRequired] = useState(true);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Basic PAN validation (ABCDE1234F format)
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(panNumber.toUpperCase())) {
      toast.error("Please enter a valid PAN number (e.g., ABCDE1234F)");
      return;
    }

    // Basic Aadhaar validation (12 digits)
    const aadhaarRegex = /^\d{12}$/;
    if (!aadhaarRegex.test(aadhaarNumber.replace(/\s/g, ""))) {
      toast.error("Please enter a valid 12-digit Aadhaar number");
      return;
    }

    toast.success("Startup Box application submitted! We'll contact you within 24 hours.");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-accent to-blue-bright text-white">
              <Rocket className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>Startup Box</CardTitle>
              <CardDescription>Launch Right, Stay Compliant</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pan" className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                PAN Number
              </Label>
              <Input
                id="pan"
                placeholder="ABCDE1234F"
                value={panNumber}
                onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                maxLength={10}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="aadhaar" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Aadhaar Number
              </Label>
              <Input
                id="aadhaar"
                placeholder="1234 5678 9012"
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value)}
                maxLength={14}
                required
              />
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border p-3">
              <input
                type="checkbox"
                id="gst"
                checked={gstRequired}
                onChange={(e) => setGstRequired(e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              <Label htmlFor="gst" className="flex items-center gap-2 cursor-pointer">
                <Building2 className="h-4 w-4" />
                I need GST Registration
              </Label>
            </div>

            <Button type="submit" className="w-full bg-blue-accent text-white hover:bg-blue-accent/90">
              Submit Application
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* What's Included */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">What&apos;s Included</CardTitle>
          <CardDescription>Everything you need to launch</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {[
              "Company / LLP Registration",
              "PAN & TAN Application",
              "GST Registration",
              "Aadhaar-linked Digital Signature (DSC)",
              "MSME / Udyam Registration",
              "First-year Compliance Calendar",
              "Dedicated Compliance Manager",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 shrink-0 text-emerald-500" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-lg bg-muted p-4">
            <p className="text-sm font-semibold">Starting from ₹4,999</p>
            <p className="mt-1 text-xs text-muted-foreground">
              One-time setup fee. Government fees additional.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ===== GROWTH BOX ===== */
function GrowthBox() {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const currentMonth = months[new Date().getMonth()];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 text-white">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>Growth Box</CardTitle>
              <CardDescription>Scale Without Worries</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Monthly Invoice Upload */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-base font-semibold">
              <Upload className="h-4 w-4" />
              Monthly GST Invoice Upload
            </Label>
            <p className="text-sm text-muted-foreground">
              Upload your invoices for {currentMonth} {new Date().getFullYear()}
            </p>

            <label
              htmlFor="gst-upload"
              className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border p-8 transition-colors hover:border-emerald-500/50 hover:bg-muted/50"
            >
              <Upload className="h-8 w-8 text-emerald-500" />
              <div className="text-center">
                <p className="text-sm font-medium">
                  Drop your {currentMonth} invoices here
                </p>
                <p className="text-xs text-muted-foreground">
                  PDF or Excel files, up to 10MB each
                </p>
              </div>
            </label>
            <Input
              id="gst-upload"
              type="file"
              accept=".pdf,.xlsx,.xls,.csv"
              multiple
              className="hidden"
              onChange={() =>
                toast.info(
                  "Upload functionality connected to Document Vault. Navigate to Documents tab to upload."
                )
              }
            />
          </div>

          {/* Monthly Filing Status */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">
              Monthly Filing Tracker
            </Label>
            <div className="space-y-2">
              {[
                { month: "June 2026", gstr1: "completed", gstr3b: "completed" },
                { month: "July 2026", gstr1: "in_progress", gstr3b: "pending" },
                { month: "August 2026", gstr1: "pending", gstr3b: "pending" },
              ].map((item) => (
                <div
                  key={item.month}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <span className="text-sm font-medium">{item.month}</span>
                  <div className="flex gap-2">
                    <Badge
                      variant={
                        item.gstr1 === "completed"
                          ? "default"
                          : item.gstr1 === "in_progress"
                          ? "secondary"
                          : "outline"
                      }
                      className="text-[10px]"
                    >
                      GSTR-1: {item.gstr1.replace("_", " ")}
                    </Badge>
                    <Badge
                      variant={
                        item.gstr3b === "completed"
                          ? "default"
                          : item.gstr3b === "in_progress"
                          ? "secondary"
                          : "outline"
                      }
                      className="text-[10px]"
                    >
                      GSTR-3B: {item.gstr3b.replace("_", " ")}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What's Included */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">What&apos;s Included</CardTitle>
          <CardDescription>Monthly compliance handled</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {[
              "GSTR-1 Return Filing (Monthly)",
              "GSTR-3B Return Filing (Monthly)",
              "Invoice Reconciliation",
              "TDS Return Filing",
              "Quarterly Financial Statements",
              "Dedicated Compliance Manager",
              "WhatsApp Priority Support",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 shrink-0 text-emerald-500" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-lg bg-muted p-4">
            <p className="text-sm font-semibold">Starting from ₹2,999/month</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Billed monthly. Cancel anytime.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ===== ANNUAL BOX ===== */
function AnnualBox() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-400 text-white">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>Annual Box</CardTitle>
              <CardDescription>Year-End, Worry-Free</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Annual Filing Checklist */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-base font-semibold">
              <FileText className="h-4 w-4" />
              Annual Compliance Checklist — AY 2026-27
            </Label>
            <div className="space-y-2">
              {[
                { task: "Collect Form 16 & salary slips", done: true },
                { task: "Gather investment proofs (80C, 80D)", done: true },
                { task: "Bank statement (all accounts)", done: false },
                { task: "Capital gains statement (if any)", done: false },
                { task: "Property rent receipts / home loan cert", done: false },
                { task: "Income Tax Return preparation", done: false },
                { task: "ROC Annual Filing", done: false },
                { task: "Audit report (if applicable)", done: false },
              ].map((item) => (
                <div
                  key={item.task}
                  className="flex items-center gap-3 rounded-lg border border-border p-3"
                >
                  <div
                    className={`flex h-5 w-5 items-center justify-center rounded-full ${
                      item.done
                        ? "bg-emerald-500 text-white"
                        : "border-2 border-border"
                    }`}
                  >
                    {item.done && <CheckCircle className="h-3 w-3" />}
                  </div>
                  <span
                    className={`text-sm ${
                      item.done
                        ? "text-muted-foreground line-through"
                        : "font-medium"
                    }`}
                  >
                    {item.task}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What's Included */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">What&apos;s Included</CardTitle>
          <CardDescription>Complete year-end compliance</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {[
              "Income Tax Return Filing",
              "Annual Financial Statements",
              "ROC Annual Filing",
              "Tax Planning & Advisory",
              "Audit Support (if applicable)",
              "Compliance Health Report",
              "Year-round support for queries",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 shrink-0 text-emerald-500" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-lg bg-muted p-4">
            <p className="text-sm font-semibold">Starting from ₹9,999/year</p>
            <p className="mt-1 text-xs text-muted-foreground">
              One-time annual fee. Includes ITR + ROC filings.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
