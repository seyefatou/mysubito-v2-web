"use client";

import React from "react";
import Image from "next/image";

import LoginForm from "./LoginForm";
import Footer from "../Footer";

export default function AdminLogin() {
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
          <h1 className="text-4xl text-[#223] mb-2">MySubito</h1>
          <p className="text-[#223] mb-8">
            Bienvenue sur l&apos;interface d&apos;administration de MySubito
          </p>
          <LoginForm />
          <div className="mt-6 text-[#223] text-sm text-end">
            <a
              href="/admin/forgot-password"
              className="underline hover:text-blue-600"
            >
              Mot de passe oublié ?
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
