import Link from "next/link";

import React from "react";

export default function Home() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Bienvenue sur MySubito V2 Website</h1>
      <ul>
        <li>
          <Link href="/login">Connexion Client</Link>
        </li>
        <li>
          <Link href="/admin/login">Accès Admin</Link>
        </li>
      </ul>
    </div>
  );
}
