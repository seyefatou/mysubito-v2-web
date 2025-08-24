"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthAdminProvider } from "@/hooks/useAuthAdmin";

const spinnerStyle: React.CSSProperties = {
  display: "inline-block",
  width: 60,
  height: 60,
  border: "6px solid #f3f3f3",
  borderTop: "6px solid #3498db",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const hasCookie = document.cookie
      .split(";")
      .some((c) => c.trim().startsWith("admin_code=ok"));
    if (!hasCookie) {
      router.replace("/admin-access");
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "60vh",
          }}
        >
          <span style={spinnerStyle} />
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return <AuthAdminProvider>{children}</AuthAdminProvider>;
}
