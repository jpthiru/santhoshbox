import { Badge } from "@/components/ui/badge";
import {
  Smartphone,
  Lock,
  Bell,
  Zap,
  FileText,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "Mobile First",
    description:
      "Access your compliance dashboard from anywhere. Upload documents, track progress, all from your phone.",
  },
  {
    icon: Lock,
    title: "Bank-Grade Security",
    description:
      "Your PAN, Aadhaar, and financial documents are encrypted and stored with enterprise-level security.",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description:
      "Never miss a GST filing date or tax deadline. Get automated WhatsApp reminders before every due date.",
  },
  {
    icon: Zap,
    title: "Instant Processing",
    description:
      "No more waiting weeks for registrations. Our digital workflow ensures fast turnaround on all filings.",
  },
  {
    icon: FileText,
    title: "Document Vault",
    description:
      "A secure digital locker for all your compliance documents. No more searching through email attachments.",
  },
  {
    icon: Headphones,
    title: "WhatsApp Support",
    description:
      "Talk to a real compliance expert on WhatsApp. No chatbots, no call queues — just instant human help.",
  },
];

export function WhyDigital() {
  return (
    <section
      id="why-digital"
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-28"
    >
      {/* Background accents */}
      <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-blue-accent/10 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-blue-bright/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="mb-4 border-blue-accent/40 bg-blue-accent/10 px-4 py-1.5 text-blue-bright"
          >
            The Digital Advantage
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why Go{" "}
            <span className="bg-gradient-to-r from-blue-bright to-blue-accent bg-clip-text text-transparent">
              Digital?
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Traditional CAs make you run around with papers. We bring the entire
            compliance process to your fingertips.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-300 hover:border-blue-accent/30 hover:bg-white/10"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-accent/20">
                <feature.icon className="h-6 w-6 text-blue-bright" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 gap-8 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm sm:grid-cols-4">
          {[
            { number: "500+", label: "Happy Clients" },
            { number: "10,000+", label: "Returns Filed" },
            { number: "20+", label: "Years Experience" },
            { number: "99.9%", label: "On-time Filing" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-blue-bright sm:text-4xl">
                {stat.number}
              </p>
              <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
