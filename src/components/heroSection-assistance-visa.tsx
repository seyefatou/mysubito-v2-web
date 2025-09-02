"use client";

import React from "react";
import Header from "./Header";
import Image from "next/image";
import Link from "next/link";

export default function HeroSectionAssistanceVisa() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-no-repeat bg-right-top mt-auto"
      style={{
        backgroundImage: "url('/assets/images/header.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay clair */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-white/10" />

      {/* Contenu principal */}
      <div className="relative z-10">
        <Header />

        <div className="flex flex-col items-start px-4 sm:px-6 md:px-10 pt-20 sm:pt-20 md:pt-36">
          {/* Titre principal avec animation avion */}
          <div className="relative">
            <h2 className="font-bold text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-tightflex flex-wrap items-center gap-2">
              <span className="text-black">Demande</span>
              <Image
                src="/assets/images/Subito-Family.jpg"
                alt="avion"
                className="inline-block w-16 sm:w-20 md:w-28 lg:w-36 animate-pulse"
                width={100}
                height={100}
              />
            </h2>
          </div>

          {/* Slogan en-dessous */}
          <div className="text-[#F56D73] font-bold text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight">
            Assistance <span className="text-black drop-shadow-2xl">visa</span>
          </div>

          {/* Texte d'intro */}
          <div className="text-black text-start mb-6">
            <p>Vous préparez un dossier de visa ? SUBITO vous accompagne pour obtenir rapidement :</p>
          </div>

          {/* Grille cliquable */}
          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl mb-8">
            <Link 
              href="/autres/assistance-visa" 
              className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 hover:border-pink-300 cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="font-medium text-gray-800">Une attestation de réservation de billet d'avion</span>
              </div>
            </Link>

            <Link 
              href="/autres/assistance-visa" 
              className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 hover:border-emerald-300 cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <span className="font-medium text-gray-800">Une attestation de réservation d'hôtel</span>
              </div>
            </Link>

            <Link 
              href="/autres/assistance-visa" 
              className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 hover:border-purple-300 cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="font-medium text-gray-800">Une assurance voyage agréée</span>
              </div>
            </Link>
          </div> */}

          {/* SVG décoratifs (masqués sur sm) */}
          <div className="hidden md:block absolute right-10 top-1/3 z-10 space-y-2">
            <svg
              width="20"
              height="20"
              viewBox="0 0 100 100"
              className="rotate-45 opacity-60"
            >
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
            <svg
              width="18"
              height="18"
              viewBox="0 0 100 100"
              className="-rotate-12 opacity-50"
            >
              <polygon points="0,0 100,50 0,100" fill="#f4f2f2ff" />
            </svg>
            <svg
              width="16"
              height="16"
              viewBox="0 0 100 100"
              className="rotate-12 opacity-40"
            >
              <polygon points="0,0 100,50 0,100" fill="#000000" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}