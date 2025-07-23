import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">
        Bienvenue sur MySubito V2 Website
      </h1>
      <ul>
        <li>
          <Link href="/login" className="text-blue-500">
            Connexion Client
          </Link>
        </li>
        <li>
          <Link href="/admin/login" className="text-blue-500">
            Accès Admin
          </Link>
        </li>
      </ul>
    </div>
  );
}
