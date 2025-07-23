"use client";

import React from "react";
import Image from "next/image";

import ForgotPasswordForm from "./ForgotPasswordForm";
import Footer from "../Footer";

export default function ForgotPassword() {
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
          <p className="text-[#223] mb-8">Réinitialiser votre mot de passe</p>
          <ForgotPasswordForm />
          <div className="mt-6 text-[#223] text-sm text-end">
            <a href="/admin/login" className="underline hover:text-blue-600">
              Retour à la connexion
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
