import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { ChatWidget } from "@/components/dashboard/chat-widget";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirect unauthenticated users (belt-and-suspenders with middleware)
  if (!user) {
    redirect("/login");
  }

  const userName = user.user_metadata?.full_name || "";
  const userEmail = user.email || "";

  return (
    <div className="flex h-screen flex-col md:flex-row">
      <DashboardNav userEmail={userEmail} userName={userName} />

      <main className="flex-1 overflow-y-auto bg-background p-4 sm:p-6 lg:p-8">
        {children}
      </main>

      <ChatWidget />
    </div>
  );
}
