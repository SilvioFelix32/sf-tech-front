import { ReactNode } from "react";
import { useRouter } from "next/router";
import { AdminDesktopOnlyGate } from "./AdminDesktopOnlyGate";

interface AdminRouteBoundaryProps {
  children: ReactNode;
}

export function AdminRouteBoundary({ children }: AdminRouteBoundaryProps) {
  const router = useRouter();
  const isAdminRoute = router.pathname.startsWith("/admin");

  if (!isAdminRoute) {
    return children;
  }

  return <AdminDesktopOnlyGate>{children}</AdminDesktopOnlyGate>;
}