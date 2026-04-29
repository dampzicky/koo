import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 已登录用户跳转到仪表盘
  if (user) {
    redirect("/dashboard");
  }

  return <>{children}</>;
}
