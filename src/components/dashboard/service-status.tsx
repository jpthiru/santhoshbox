"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
} from "lucide-react";

type ServiceStatus = "completed" | "in_progress" | "pending" | "action_needed";

interface Service {
  id: string;
  name: string;
  description: string;
  status: ServiceStatus;
  dueDate: string;
}

// Demo data — in production this comes from Supabase
const demoServices: Service[] = [
  {
    id: "1",
    name: "GST Return - July 2026",
    description: "GSTR-3B monthly return filing",
    status: "in_progress",
    dueDate: "20 Aug 2026",
  },
  {
    id: "2",
    name: "TDS Return - Q1",
    description: "Form 24Q quarterly TDS filing",
    status: "completed",
    dueDate: "31 Jul 2026",
  },
  {
    id: "3",
    name: "GST Return - June 2026",
    description: "GSTR-1 monthly return filing",
    status: "completed",
    dueDate: "11 Jul 2026",
  },
  {
    id: "4",
    name: "Income Tax Return - AY 2026-27",
    description: "ITR filing for the assessment year",
    status: "pending",
    dueDate: "31 Jul 2026",
  },
  {
    id: "5",
    name: "ROC Annual Filing",
    description: "Annual return filing with MCA",
    status: "action_needed",
    dueDate: "30 Sep 2026",
  },
];

const statusConfig: Record<
  ServiceStatus,
  { label: string; icon: typeof Clock; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  completed: { label: "Completed", icon: CheckCircle, variant: "default" },
  in_progress: { label: "In Progress", icon: Clock, variant: "secondary" },
  pending: { label: "Pending", icon: FileText, variant: "outline" },
  action_needed: { label: "Action Needed", icon: AlertCircle, variant: "destructive" },
};

export function ServiceStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Active Services</CardTitle>
        <CardDescription>
          Track the status of all your compliance filings
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {demoServices.map((service) => {
            const config = statusConfig[service.status];
            const Icon = config.icon;
            return (
              <div
                key={service.id}
                className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-start gap-3">
                  <Icon
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      service.status === "completed"
                        ? "text-emerald-500"
                        : service.status === "in_progress"
                        ? "text-blue-accent"
                        : service.status === "action_needed"
                        ? "text-destructive"
                        : "text-muted-foreground"
                    }`}
                  />
                  <div>
                    <p className="text-sm font-medium">{service.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <Badge variant={config.variant} className="text-xs">
                    {config.label}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Due: {service.dueDate}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
