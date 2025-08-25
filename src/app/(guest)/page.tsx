"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import Villes from "@/components/Villes";
import Footer from "@/components/Footer";
import VehiculeSection from "@/components/Vehicules";
import LocationPermissionPopup from "@/components/LocationPermissionPopup";

export default function HomePage() {
  const router = useRouter();
  const [showLocationPopup, setShowLocationPopup] = useState(false);
  const [_selectedCountry, setSelectedCountry] = useState<{
    id: number;
    name: string;
    code: string;
    flag: string;
    description: string;
    isActive: boolean;
  } | null>(null);

  const isMaintenance = process.env.NEXT_PUBLIC_ENV;
  if (isMaintenance === "development") {
    router.push("/maintenance");
  }

  // Vérifier si l'utilisateur a déjà sélectionné un pays
  useEffect(() => {
    const checkAndShowModal = () => {
      const hasCountrySelected = localStorage.getItem("selectedCountry");

      // Afficher le popup si :
      // 1. Aucun pays n'est sélectionné
      // 2. L'utilisateur a refusé (selectedCountry === "denied")
      if (!hasCountrySelected || hasCountrySelected === "denied") {
        // Petit délai pour laisser la page se charger
        const timer = setTimeout(() => {
          setShowLocationPopup(true);
          // Ne pas définir locationPopupShown pour permettre l'affichage répété si "denied"
        }, 2000);

        return () => clearTimeout(timer);
      }
    };

    checkAndShowModal();

    // Écouter l'événement pour forcer l'affichage du modal
    const handleShowModal = () => {
      console.log("Événement showLocationModal reçu");
      setShowLocationPopup(true);
    };

    window.addEventListener("showLocationModal", handleShowModal);

    return () => {
      window.removeEventListener("showLocationModal", handleShowModal);
    };
  }, []);

  const handleCountrySelected = (country: {
    id: number;
    name: string;
    code: string;
    flag: string;
    description: string;
    isActive: boolean;
  }) => {
    setSelectedCountry(country);
    localStorage.setItem("selectedCountry", JSON.stringify(country));
    setShowLocationPopup(false);

    // Déclencher un événement personnalisé pour notifier le header
    window.dispatchEvent(
      new CustomEvent("countryChanged", {
        detail: { country },
      })
    );

    // Vous pouvez utiliser ces informations pour améliorer l'expérience utilisateur
    console.log("Pays sélectionné:", country);
  };

  const handleLocationPermissionDenied = () => {
    localStorage.setItem("selectedCountry", "denied");
    setShowLocationPopup(false);
    // Ne pas définir locationPopupShown pour permettre l'affichage répété
  };

  const handleClosePopup = () => {
    setShowLocationPopup(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <Villes />
      <VehiculeSection />
      <Footer />

      {/* Popup de sélection de pays */}
      <LocationPermissionPopup
        isOpen={showLocationPopup}
        onClose={handleClosePopup}
        onCountrySelected={handleCountrySelected}
        onPermissionDenied={handleLocationPermissionDenied}
      />
    </div>
  );
}
