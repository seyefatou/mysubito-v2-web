"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminAccess() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Code d'accès admin fictif : 'ADMIN123'
    if (code === "ADMIN123") {
      // Pose le cookie admin_code côté client
      document.cookie = "admin_code=ok; path=/; max-age=600";
      router.push("/admin/login");
    } else {
      setError("Code incorrect");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Accès Admin</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="Code admin"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button type="submit">Valider</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
