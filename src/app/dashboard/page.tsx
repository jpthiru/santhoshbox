import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  TrendingUp,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
} from "lucide-react";
import { ServiceStatus } from "@/components/dashboard/service-status";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const userName = user?.user_metadata?.full_name || "there";

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Welcome back, {userName}!
        </h1>
        <p className="mt-1 text-muted-foreground">
          Here&apos;s an overview of your compliance status.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: "Active Filings",
            value: "3",
            icon: FileText,
            color: "text-blue-accent",
            bg: "bg-blue-accent/10",
          },
          {
            title: "Completed",
            value: "12",
            icon: CheckCircle,
            color: "text-emerald-500",
            bg: "bg-emerald-500/10",
          },
          {
            title: "In Progress",
            value: "2",
            icon: Clock,
            color: "text-amber-500",
            bg: "bg-amber-500/10",
          },
          {
            title: "Action Needed",
            value: "1",
            icon: AlertCircle,
            color: "text-destructive",
            bg: "bg-destructive/10",
          },
        ].map((stat) => (
          <Card key={stat.title}>
            <CardContent className="flex items-center gap-4 p-6">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}
              >
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Service Status List */}
      <ServiceStatus />

      {/* Upcoming Deadlines */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="h-5 w-5" />
            Upcoming Deadlines
          </CardTitle>
          <CardDescription>
            Important compliance dates to remember
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                date: "11 Aug 2026",
                task: "GSTR-1 Filing (July)",
                urgency: "high",
              },
              {
                date: "20 Aug 2026",
                task: "GSTR-3B Filing (July)",
                urgency: "medium",
              },
              {
                date: "30 Sep 2026",
                task: "ROC Annual Filing",
                urgency: "low",
              },
              {
                date: "15 Oct 2026",
                task: "Advance Tax - Q2",
                urgency: "low",
              },
            ].map((deadline) => (
              <div
                key={deadline.task}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      deadline.urgency === "high"
                        ? "bg-destructive"
                        : deadline.urgency === "medium"
                        ? "bg-amber-500"
                        : "bg-emerald-500"
                    }`}
                  />
                  <span className="text-sm font-medium">{deadline.task}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {deadline.date}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
