"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Footer from "../admin/Footer";
import AccessCode from "./AccessCode";

export default function AdminAccess() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const hasCookie = document.cookie
      .split(";")
      .some((c) => c.trim().startsWith("admin_code=ok"));
    if (hasCookie) {
      router.replace("/admin/login");
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) {
    return (
      <div className="p-10 text-center">
        <div className="flex justify-center items-center h-[60vh]">
          <span className="animate-spin-slow" />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-[calc(100vh-100px)] bg-white flex justify-center items-center">
        <div className="bg-white min-w-[400px] max-w-[90vw] text-center">
          <Image
            src="/assets/logo/favicon.png"
            alt="Logo"
            width={80}
            height={80}
            className="mb-4 mx-auto"
            style={{ width: "auto", height: "auto" }}
          />
          <h1 className="text-4xl text-[#223] mb-2">
            Panel d&apos;administration
          </h1>
          <p className="text-[#223] mb-8">Entrez le code d&apos;accès</p>
          <AccessCode />
          <div className="text-muted-foreground text-sm mt-8">
            <p>
              Code d&apos;accès du moment envoyé par email à votre adresse email
              professionnelle
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
