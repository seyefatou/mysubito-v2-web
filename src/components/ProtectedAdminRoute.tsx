"use client";

import { useRequireAuth } from "@/hooks/useAuth";
import { Icon } from "@iconify/react";

interface ProtectedAdminRouteProps {
  children: React.ReactNode;
}

export default function ProtectedAdminRoute({
  children,
}: ProtectedAdminRouteProps) {
  const { isAuthenticated, isLoading } = useRequireAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#f24c74] to-[#f67773] rounded-full mb-4">
            <Icon icon="mdi:car" className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Chargement...
          </h2>
          <div className="w-8 h-8 border-2 border-[#f24c74] border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // useRequireAuth gère la redirection
  }

  return <>{children}</>;
}
