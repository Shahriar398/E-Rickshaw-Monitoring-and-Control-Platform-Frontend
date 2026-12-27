import RoleLayout from "@/components/RoleLayout";
import type { ReactNode } from "react";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleLayout expectedRole="OWNER">
      {children}
    </RoleLayout>
  );
}