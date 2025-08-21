"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/auth-service";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean; // true = nécessite une authentification, false = nécessite d'être non authentifié
}

export default function AuthGuard({
  children,
  requireAuth = false,
}: AuthGuardProps) {
  const router = useRouter();

  useEffect(() => {
    const isAuthenticated = authService.isAuthenticated();

    if (requireAuth && !isAuthenticated) {
      // Si l'authentification est requise mais l'utilisateur n'est pas connecté
      router.push("/login");
    } else if (!requireAuth && isAuthenticated) {
      // Si l'utilisateur est connecté mais essaie d'accéder aux pages d'auth
      router.push("/");
    }
  }, [requireAuth, router]);

  return <>{children}</>;
}
