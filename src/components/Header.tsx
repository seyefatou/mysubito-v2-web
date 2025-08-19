"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronDown,
  Globe,
  ChevronRight,
  Menu,
  X,
  User,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react/dist/iconify.js";

export default function Header() {
  const router = useRouter();
  const [language] = useState("FR");
  const [currency] = useState("XOF");
  const [region, setRegion] = useState("Sénégal");
  const [isAuth] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showRegionDropdown, setShowRegionDropdown] = useState(false);
  const [isLoadingLocation, setIsLoadingLocation] = useState(true);

  const regions = [
    { code: "SN", name: "Sénégal", flag: "🇸🇳" },
    { code: "CI", name: "Côte d'Ivoire", flag: "🇨🇮" },
  ];

  // Fonction pour obtenir la région par code pays
  const getRegionByCode = (countryCode: string) => {
    const region = regions.find((reg) => reg.code === countryCode);
    return region ? region.name : "Sénégal";
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Récupérer la localisation du client
  useEffect(() => {
    const detectUserLocation = async () => {
      try {
        // Essayer d'abord avec l'API de géolocalisation
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const { latitude, longitude } = position.coords;

              try {
                // Utiliser l'API de géocodage inverse pour obtenir le pays
                const response = await fetch(
                  `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=fr`
                );

                if (response.ok) {
                  const data = await response.json();
                  const countryCode = data.countryCode;
                  const detectedRegion = getRegionByCode(countryCode);
                  setRegion(detectedRegion);
                  console.log("Région détectée par GPS:", detectedRegion);
                } else {
                  throw new Error("Erreur API géocodage");
                }
              } catch (geoError) {
                console.log("Erreur géocodage, utilisation de l'IP");
                await detectByIP();
              }
              setIsLoadingLocation(false);
            },
            async (error) => {
              console.log("Géolocalisation refusée, utilisation de l'IP");
              await detectByIP();
            },
            {
              enableHighAccuracy: false,
              timeout: 10000,
              maximumAge: 300000,
            }
          );
        } else {
          console.log("Géolocalisation non supportée, utilisation de l'IP");
          await detectByIP();
        }
      } catch (error) {
        console.log("Erreur de détection de localisation:", error);
        setIsLoadingLocation(false);
      }
    };

    const detectByIP = async () => {
      try {
        // Utiliser l'API ipapi.co pour détecter le pays par IP
        const response = await fetch("https://ipapi.co/json/", {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        });

        if (response.ok) {
          const data = await response.json();
          const countryCode = data.country_code;
          const detectedRegion = getRegionByCode(countryCode);
          setRegion(detectedRegion);
          console.log("Région détectée par IP:", detectedRegion);
        } else {
          throw new Error("Erreur API IP");
        }
        setIsLoadingLocation(false);
      } catch (error) {
        console.log("Erreur de détection par IP:", error);
        setIsLoadingLocation(false);
      }
    };

    detectUserLocation();
  }, []);

  // Fermer le dropdown quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showRegionDropdown) {
        const target = event.target as Element;
        if (!target.closest(".relative")) {
          setShowRegionDropdown(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showRegionDropdown]);

  const menu = [
    {
      name: "Accueil",
      icon: null,
      link: "/",
      isActive: true,
    },
    {
      name: "Transfert-Aeroport",
      icon: <Icon icon="mdi:airport-shuttle" width="24" height="24" />,
      link: "/transfert-aeroport",
      isActive: false,
    },
    {
      name: "Inter-Villes",
      icon: <Icon icon="lets-icons:road-fill" width="24" height="24" />,
      link: "/inter-villes",
      isActive: false,
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-10 transition-all duration-300 ${
        isScrolled ? "    " : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between lg:pl-10 py-0 mx-auto h-[64px]">
        {/* Logo */}
        <div className="text-xl font-semibold text-black flex items-center gap-1">
          Mysubito<span className="text-sm font-normal">.net</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center w-full max-w-6xl relative">
          {/* SVG Background avec la vraie forme */}
          <div className="relative w-full h-22 overflow-">
            <svg
              className="absolute inset-0 drop-shadow-[] w-full h-full"
              viewBox="0 0 1463 104"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M1817.08 -4C1595.6 -3.99978 1651.43 104 1479.1 104L286.155 104V103.964L159.056 103.964C77.9574 103.964 104.228 -3.99978 0 -4L1817.08 -4Z"
                fill="white"
              />
            </svg>

            {/* Menu content par-dessus le SVG */}
            <div className="relative z-10 flex items-center ml-20 h-full p-12 ">
              {/* Menu à gauche */}
              <nav className="flex gap-4">
                {menu.map((item, index) => (
                  <Link
                    key={index}
                    href={item.link}
                    className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm ${
                      item.isActive
                        ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-medium"
                        : "text-black hover:bg-gradient-to-r hover:from-[#f24c74] hover:to-[#f67773] hover:text-white"
                    } transition`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>

              {/* Zone droite */}
              <div className="flex items-center gap-4 ml-auto">
                {/* Sélecteur de région */}
                <div className="relative">
                  <div
                    className="flex items-center gap-1 text-sm text-black cursor-pointer hover:text-[#f24c74] transition-colors"
                    onClick={() => setShowRegionDropdown(!showRegionDropdown)}
                  >
                    <MapPin className="w-4 h-4" />
                    <span>{isLoadingLocation ? "Détection..." : region}</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>

                  {/* Dropdown des régions */}
                  {showRegionDropdown && (
                    <div className="absolute top-full z-50 left-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200  rounded-t-xl min-w-[200px] ">
                      {regions.map((reg) => (
                        <button
                          key={reg.code}
                          onClick={() => {
                            setRegion(reg.name);
                            setShowRegionDropdown(false);
                          }}
                          className={`w-full px-4 py-2 rounded-xl text-left text-sm hover:bg-gray-50 flex items-center gap-2 ${
                            region === reg.name
                              ? "bg-[#f24c74] text-white"
                              : "text-gray-700"
                          }`}
                        >
                          <span className="text-lg">{reg.flag}</span>
                          <span>{reg.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1 text-sm text-black cursor-pointer">
                  <Globe className="w-4 h-4" />
                  <span>{language}</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-1 text-sm text-black cursor-pointer">
                  <span>{currency}</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                {isAuth && (
                  <div className="flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white ml-4">
                    <User className="w-5 h-5 mr-2" />
                    <div className="flex flex-col text-left leading-tight max-w-[120px] overflow-hidden">
                      <span className="text-sm font-bold truncate">
                        Fatou...
                      </span>
                      <span className="text-xs truncate">
                        fatouseye@gmail.com
                      </span>
                    </div>
                    <ChevronDown className="ml-2 w-4 h-4" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden bg-white border border-gray-300 rounded-full p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-4" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className={`lg:hidden px-4 py-4 space-y-2 transition-all duration-300 ${
            isScrolled ? "bg-white shadow-md" : "bg-transparent"
          }`}
        >
          <nav className="flex flex-col gap-2">
            {menu.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-base font-medium ${
                  item.isActive
                    ? "bg-[#f24c74] text-white"
                    : "text-black hover:bg-gray-100"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          <div className="border-t pt-4">
            <div className="flex justify-between">
              <div className="flex items-center gap-1 text-sm">
                <Globe className="w-4 h-4" />
                <span>{language}</span>
                <ChevronDown className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1 text-sm">
                <span>{currency}</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            {isAuth && (
              <div className="mt-4 flex items-center px-4 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg">
                <User className="w-5 h-5 mr-2" />
                <div className="flex flex-col text-left text-sm">
                  <span className="font-bold truncate max-w-[120px]">
                    Fatou...
                  </span>
                  <span className="text-xs opacity-80 truncate max-w-[120px]">
                    fatouseye@gmail.com
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
