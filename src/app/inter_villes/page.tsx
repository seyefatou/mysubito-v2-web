"use client";

import React from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import Vehicule from "@/components/Vehicules";
import Footer from "@/components/Footer";
import VillesDispo from "@/components/Villes-dispo";

export default function HomePage() {
  const router = useRouter();

  const isMaintenance = process.env.NEXT_PUBLIC_ENV;
  if (isMaintenance === "development") {
    router.push("/maintenance");
  }

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <VillesDispo />
      <Vehicule />
      <Footer />
    </div>
  );
}
