import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Rocket,
  TrendingUp,
  CalendarCheck,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const boxes = [
  {
    name: "Startup Box",
    icon: Rocket,
    tagline: "Launch Right, Stay Compliant",
    price: "From ₹4,999",
    badge: "Most Popular",
    color: "from-blue-accent to-blue-bright",
    features: [
      "Company / LLP Registration",
      "PAN & TAN Application",
      "GST Registration",
      "Aadhaar-linked DSC",
      "MSME / Udyam Registration",
      "First-year compliance calendar",
    ],
    documents: ["PAN Card", "Aadhaar Card", "Address Proof", "Bank Statement"],
  },
  {
    name: "Growth Box",
    icon: TrendingUp,
    tagline: "Scale Without Worries",
    price: "From ₹2,999/mo",
    badge: "Best Value",
    color: "from-emerald-500 to-teal-400",
    features: [
      "Monthly GST Return Filing (GSTR-1, 3B)",
      "Invoice Upload & Reconciliation",
      "TDS Return Filing",
      "Quarterly Financial Statements",
      "Dedicated Compliance Manager",
      "WhatsApp Priority Support",
    ],
    documents: ["Monthly GST Invoices", "Bank Statements", "Expense Bills"],
  },
  {
    name: "Annual Box",
    icon: CalendarCheck,
    tagline: "Year-End, Worry-Free",
    price: "From ₹9,999/yr",
    badge: null,
    color: "from-amber-500 to-orange-400",
    features: [
      "Income Tax Return Filing",
      "Annual Financial Statements",
      "ROC Annual Filing",
      "Tax Planning & Advisory",
      "Audit Support (if applicable)",
      "Compliance Health Report",
    ],
    documents: ["Form 16", "Investment Proofs", "Bank Statements", "Property Details"],
  },
];

export function Boxes() {
  return (
    <section id="services" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="secondary"
            className="mb-4 px-4 py-1.5 text-sm"
          >
            Our Compliance Boxes
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Pick Your{" "}
            <span className="text-blue-accent">Compliance Box</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Transparent pricing. No hidden fees. Choose the box that fits your
            business stage.
          </p>
        </div>

        {/* Box Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {boxes.map((box) => (
            <Card
              key={box.name}
              className="group relative overflow-hidden border-border/50 transition-all duration-300 hover:border-blue-accent/30 hover:shadow-xl hover:shadow-blue-accent/5"
            >
              {/* Gradient top bar */}
              <div
                className={`h-1.5 w-full bg-gradient-to-r ${box.color}`}
              />

              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${box.color} text-white`}>
                    <box.icon className="h-6 w-6" />
                  </div>
                  {box.badge && (
                    <Badge className="bg-blue-accent/10 text-blue-accent">
                      {box.badge}
                    </Badge>
                  )}
                </div>
                <CardTitle className="mt-4 text-xl">{box.name}</CardTitle>
                <CardDescription className="text-base">
                  {box.tagline}
                </CardDescription>
                <p className="mt-2 text-2xl font-bold text-foreground">
                  {box.price}
                </p>
              </CardHeader>

              <CardContent className="pb-4">
                <ul className="space-y-3">
                  {box.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Required Documents */}
                <div className="mt-6 rounded-lg bg-muted/50 p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Documents Needed
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {box.documents.map((doc) => (
                      <Badge
                        key={doc}
                        variant="outline"
                        className="text-xs font-normal"
                      >
                        {doc}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Link href="/signup" className="w-full">
                  <Button className="w-full bg-navy text-white hover:bg-navy-light">
                    Choose {box.name}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
