"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronDown,
  Globe,
  ChevronRight,
  Menu,
  X,
  User,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname(); // Pour obtenir l'URL actuelle
  const [language] = useState("FR");
  const [currency] = useState("XOF");
  const [isAuth] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menu = [
    {
      name: "Accueil",
      icon: null,
      link: "/",
    },
    {
      name: "Transfert-Aeroport",
      icon: (
        <Image
          src="/assets/icons/airplane.png"
          alt="airplane"
          width={18}
          height={18}
        />
      ),
      link: "/transfert-aeroport",
    },
    {
      name: "Inter-Villes",
      icon: (
        <Image
          src="/assets/icons/car.png"
          alt="car"
          width={18}
          height={18}
        />
      ),
      link: "/inter-villes",
    },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md lg:bg-transparent' : 'bg-transparent'
      }`}>
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-0 max-w-screen-2xl mx-auto h-[64px]">
        {/* Logo */}
        <div className="text-xl font-semibold text-black flex items-center gap-1">
          Mysubito<span className="text-sm font-normal">.net</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center bg-white rounded-[40px] px-6 py-2 shadow-lg ml-8 w-full max-w-4xl">
          {/* Menu à gauche */}
          <nav className="flex gap-4">
            {menu.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm transition ${
                  pathname === item.link
                    ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-medium"
                    : "text-black hover:bg-[#f24c74] hover:text-white"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Zone droite */}
          <div className="flex items-center gap-4 ml-auto">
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
                  <span className="text-sm font-bold truncate">Fatou...</span>
                  <span className="text-xs truncate">fatouseye@gmail.com</span>
                </div>
                <ChevronDown className="ml-2 w-4 h-4" />
              </div>
            )}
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
                  pathname === item.link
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