"use client";

import React, { useState } from "react";
import { ChevronDown, Globe, ChevronRight, Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const [language, setLanguage] = useState("FR");
  const [currency, setCurrency] = useState("XOF");
  const [isAuth, setIsAuth] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAuth = () => {
    setIsAuth(!isAuth);
  };

  const menu = [
    {
      name: "Accueil",
      icon: null,
      link: "/",
      isActive: true,
    },
    {
      name: "Transfert Aéroport",
      icon: (
        <Image
          src="/assets/icons/airplane.png"
          alt="Transfert-Aeroport"
          width={20}
          height={20}
        />
      ),
      link: "/transfert-aeroport",
      isActive: false,
    },
    {
      name: "Inter Villes",
      icon: (
        <Image
          src="/assets/icons/car.png"
          alt="Inter-Villes"
          width={20}
          height={20}
        />
      ),
      link: "/inter-villes",
      isActive: false,
    },
    {
      name: "Location",
      icon: (
        <Image
          src="/assets/icons/car.png"
          alt="Inter-Villes"
          width={20}
          height={20}
        />
      ),
      link: "/location",
      isActive: false,
    },
  ];

  return (
    <header className="w-full bg-transparent pt-10 relative">
      <div className="w-full mx-auto flex items-center">
        {/* Logo */}
        <div className="text-2xl sm:text-3xl lg:text-3xl font-semibold text-gray-900 flex items-center gap-2 ml-4 sm:ml-10 lg:ml-10">
          Mysubito
          <span className="text-gray-900 text-sm sm:text-lg lg:text-md font-normal">
            .net
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex bg-white shadow-sm z-50 flex items-center justify-between ml-auto w-full max-w-7xl rounded-l-md">
          <nav className="flex items-center gap-4 p-4 w-full">
            {menu.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                className={`flex items-center px-4 py-2 gap-1 text-gray-700 transition font-normal text-lg lg:text-2xl ${
                  item.isActive
                    ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-full"
                    : "hover:bg-gradient-to-r from-[#f24c74] to-[#f67773] hover:text-white rounded-full"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-black font-light text-md cursor-pointer">
              <Globe className="w-4 h-4" />
              <span>{language}</span>
              <ChevronDown className="w-4 h-4" />
            </div>

            <div className="flex items-center gap-1 text-black font-light text-md cursor-pointer mr-6">
              <span>{currency}</span>
              <ChevronDown className="w-4 h-4" />
            </div>

            {isAuth ? (
              <button className="flex items-center px-6 py-4 rounded-full text-white bg-gradient-to-r from-[#f24c74] to-[#f67773] shadow-md hover:shadow-lg transition w-fit mr-6">
                <Image
                  src="/assets/logo/favicon.png"
                  alt="subito logo"
                  width={50}
                  height={50}
                  className="mr-2"
                />
                <div className="flex flex-col text-left leading-tight mr-20">
                  <span className="text-md font-bold truncate max-w-[120px]">
                    Thiaka BADJI
                  </span>
                  <span className="text-xs opacity-80 truncate max-w-[120px]">
                    izthiaka@gmail.com
                  </span>
                </div>
              </button>
            ) : (
              <button
                onClick={() => router.push("/login")}
                className="flex items-center px-6 py-4 rounded-full text-white bg-gradient-to-r from-[#f24c74] to-[#f67773] shadow-md hover:shadow-lg transition w-fit mr-6"
              >
                <span className="text-md font-bold truncate max-w-[120px]">
                  Se connecter
                </span>
                <ChevronRight className="w-4 h-4 bg-black rounded-full p-1 m-2" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden ml-auto p-2 rounded-lg bg-white shadow-sm"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 text-gray-700" />
          ) : (
            <Menu className="w-6 h-6 text-gray-700" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg z-50 mt-2 mx-4 rounded-lg">
          <nav className="flex flex-col p-4">
            {menu.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center px-4 py-3 gap-2 text-gray-700 transition font-medium text-lg ${
                  item.isActive
                    ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg"
                    : "hover:bg-gray-50 rounded-lg"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}

            {/* Mobile User Section */}
            <div className="border-t mt-4 pt-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-black font-light text-sm">
                    <Globe className="w-4 h-4" />
                    <span>{language}</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1 text-black font-light text-sm">
                    <span>{currency}</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {isAuth ? (
                <button className="flex items-center w-full px-4 py-3 rounded-lg text-white bg-gradient-to-r from-[#f24c74] to-[#f67773] shadow-md">
                  <Image
                    src="/assets/logo/favicon.png"
                    alt="subito logo"
                    width={40}
                    height={40}
                    className="mr-3"
                  />
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-bold">Thiaka BADJI</span>
                    <span className="text-xs opacity-80">
                      izthiaka@gmail.com
                    </span>
                  </div>
                </button>
              ) : (
                <button
                  onClick={() => {
                    router.push("/login");
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center w-full px-4 py-3 rounded-lg text-white bg-gradient-to-r from-[#f24c74] to-[#f67773] shadow-md"
                >
                  <span className="text-sm font-bold">Se connecter</span>
                  <ChevronRight className="w-4 h-4 bg-black rounded-full p-1 ml-auto" />
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
