import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 未登录用户跳转到登录页
  if (!user) {
    redirect("/login");
  }

  return (
    <DashboardShell
      user={{
        email: user.email ?? "",
        user_metadata: user.user_metadata as {
          full_name?: string;
          avatar_url?: string;
        },
      }}
    >
      {children}
    </DashboardShell>
  );
}
