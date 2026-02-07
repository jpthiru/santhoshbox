import { Box, Mail, Phone, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer id="contact" className="bg-navy-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-accent">
                <Box className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold">Sundar Compliance</span>
                <span className="ml-1 text-blue-bright">| Box</span>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              India&apos;s modern compliance platform, backed by 20+ years of
              chartered accountancy expertise. We handle your compliance so
              you can focus on growing your business.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "GST Registration & Returns",
                "Company Registration",
                "Income Tax Filing",
                "TDS Returns",
                "MSME Registration",
              ].map((service) => (
                <li key={service}>
                  <span className="text-sm text-slate-400 transition-colors hover:text-white cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <Phone className="h-4 w-4 text-blue-accent" />
                +91 9524 898971
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="h-4 w-4 text-blue-accent" />
                hello@santhoshbox.in
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-accent" />
                Chennai, Tamil Nadu, India
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Sundar Compliance Box. All rights
            reserved. | santhoshbox.in
          </p>
          <p className="text-xs text-slate-500">
            Built with trust. Powered by technology.
          </p>
        </div>
      </div>
    </footer>
  );
}
