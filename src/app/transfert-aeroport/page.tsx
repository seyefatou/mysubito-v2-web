"use client";

import React from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import VillesDispo from "@/components/Villes-dispo";
import VehicleList from "@/components/VehiclesList";
import Footer from "@/components/Footer";

export default function TransfertAeroport() {
  const router = useRouter();

  const isMaintenance = process.env.NEXT_PUBLIC_ENV;
  if (isMaintenance === "development") {
    router.push("/maintenance");
  }

  return (
    <div className="min-h-screen bg-white">
<HeroSection typeSearch="flight" />
        <VillesDispo />
      <VehicleList />
      <Footer />
    </div>
  );
}
