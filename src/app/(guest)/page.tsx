"use client";

import React from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import Villes from "@/components/Villes";
import Footer from "@/components/Footer";
import VehiculeSection from "@/components/Vehicules";

export default function HomePage() {
  const router = useRouter();

  const isMaintenance = process.env.NEXT_PUBLIC_ENV;
  if (isMaintenance === "development") {
    router.push("/maintenance");
  }

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <Villes />
      <VehiculeSection />
      <Footer />
    </div>
  );
}
