import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Shield,
  Clock,
  Award,
  CheckCircle,
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden gradient-navy">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-4xl text-center">
          {/* Trust Badge */}
          <Badge
            variant="outline"
            className="mb-6 border-blue-accent/40 bg-blue-accent/10 px-4 py-1.5 text-blue-bright"
          >
            <Award className="mr-2 h-3.5 w-3.5" />
            Trusted by 500+ Indian Businesses
          </Badge>

          {/* Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Compliance.{" "}
            <span className="bg-gradient-to-r from-blue-bright to-blue-accent bg-clip-text text-transparent">
              In a Box.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            20+ years of Indian compliance expertise, delivered through a modern
            digital platform. GST, Income Tax, Company Registrations &mdash;
            all handled by professionals you can trust.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-blue-accent px-8 text-base text-white hover:bg-blue-accent/90"
              >
                Start Your Compliance Journey
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href="#services">
              <Button
                size="lg"
                variant="outline"
                className="border-white/50 bg-white/10 px-8 text-base text-white hover:bg-white/20"
              >
                Explore Our Boxes
              </Button>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "100% Secure",
                desc: "Bank-grade encryption for all documents",
              },
              {
                icon: Clock,
                title: "20+ Years",
                desc: "Seasoned chartered accountants",
              },
              {
                icon: CheckCircle,
                title: "Zero Penalties",
                desc: "On-time filings, every single time",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <item.icon className="h-8 w-8 text-blue-bright" />
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
