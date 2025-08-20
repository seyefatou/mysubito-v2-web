"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import VillesDispo from "@/components/Villes-dispo";
import VehicleList from "@/components/VehiclesList";
import StatSection from "@/components/ui/stats";
import Footer from "@/components/Footer";

export default function TransfertAeroport() {
  const router = useRouter();
  const vehicleListRef = useRef<HTMLDivElement | null>(null);
  const [searchData, setSearchData] = useState({
    isValid: false,
    category: "",
    categoryName: "",
    searchDetails: undefined as {
      departure: string;
      arrival: string;
      departureDate: Date | null;
      returnDate?: Date | null;
      tripType: "one_way" | "round_trip";
      tripDirection: "aeroport" | "inter_city";
      fromAirport: boolean;
    } | undefined,
  });

  const isMaintenance = process.env.NEXT_PUBLIC_ENV;
  if (isMaintenance === "development") {
    router.push("/maintenance");
  }

  const handleSearchSubmit = (data: {
    isValid: boolean;
    category: string;
    categoryName: string;
    searchDetails?: {
      departure: string;
      arrival: string;
      departureDate: Date | null;
      returnDate?: Date | null;
      tripType: "one_way" | "round_trip";
      tripDirection: "aeroport" | "inter_city";
      fromAirport: boolean;
    };
  }) => {
    setSearchData(data);
  };

  // Scroll automatique quand searchData devient valide
  useEffect(() => {
    if (searchData.isValid && vehicleListRef.current) {
      vehicleListRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [searchData.isValid]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroSection typeSearch="flight" onSearchSubmit={handleSearchSubmit} />

      {/* VehicleList avec vague décorative */}
      {searchData.isValid && (
        <div ref={vehicleListRef} className="relative">
          {/* Vague en haut */}
          <div className="absolute -top-10 left-0 flex justify-center w-full overflow-hidden leading-none">
          <svg width="1057" height="49" viewBox="0 0 1057 49" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 49C109.445 48.9999 81.8591 8.77383e-05 167.017 2.65388e-10L889.983 0C975.141 3.43323e-05 947.555 48.9999 1057 49L0 49Z" fill="#FFFFFFFF"/>
</svg>

          </div>


          {/* Contenu VehicleList */}
          <div className="bg-white relative z-10">
            <VehicleList 
              categoryName={searchData.categoryName} 
              searchData={searchData.searchDetails}
            />
          </div>
  {/* Stats Section */}
      <StatSection />
        </div>
      )}

    

      {/* Villes disponibles */}
        <div className="relative">

          {/* Vague en haut */}
          <div className="absolute -top-10 left-0 flex justify-center w-full overflow-hidden leading-none">
          <svg width="1057" height="49" viewBox="0 0 1057 49" fill="none" xmlns="http://www.w3.org/2000/svg">
 <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#F15579FF" />
      <stop offset="100%" stopColor="#FF706BFF" />
    </linearGradient>
  </defs>
<path d="M0 49C109.445 48.9999 81.8591 8.77383e-05 167.017 2.65388e-10L889.983 0C975.141 3.43323e-05 947.555 48.9999 1057 49L0 49Z"     fill="url(#grad1)"
></path>
</svg>

          </div>
      <VillesDispo />
</div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

