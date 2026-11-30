import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/navigation/sidebar";
import AyudaPantalla from "@/components/tutoriales/AyudaPantalla";
import type { Rol } from "@/types";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const user = session.user as { name: string; rol: Rol };

  return (
    <div className="flex min-h-screen">
      <Sidebar userRol={user.rol} userName={user.name} />
      <main className="flex-1 overflow-auto pb-20 md:pb-0">
        <div className="p-4 pt-5 md:p-8">
          {children}
        </div>
        <AyudaPantalla audiencia="staff" />
      </main>
    </div>
  );
}
