"use client";

import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f24c74] via-[#f67773] to-[#f24c74] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Grandes formes géométriques en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Rectangle blanc en haut à gauche */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-white rounded-3xl transform rotate-12 opacity-90"></div>

        {/* Rectangle blanc en bas à gauche */}
        <div className="absolute -bottom-32 left-20 w-80 h-80 bg-white rounded-3xl transform -rotate-12 opacity-90"></div>

        {/* Rectangle blanc en haut à droite */}
        <div className="absolute -top-32 -right-20 w-96 h-96 bg-white rounded-3xl transform -rotate-12 opacity-90"></div>

        {/* Rectangle blanc en bas à droite */}
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white rounded-3xl transform rotate-12 opacity-90"></div>

        {/* Grande forme "4" en bas à droite */}
        <div className="absolute bottom-0 right-0 w-96 h-96">
          <div className="text-[#f24c74]/30 text-[20rem] font-black leading-none select-none transform rotate-12">
            4
          </div>
        </div>

        {/* Flèche rose en haut */}
        <div className="absolute top-16 left-1/4 w-16 h-16 bg-[#f24c74] transform rotate-45 rounded-lg"></div>
        <div className="absolute top-20 left-1/4 w-8 h-8 bg-[#f24c74] transform -rotate-45 rounded-sm ml-6 -mt-2"></div>
      </div>

      {/* Contenu central */}
      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Carte principale blanche */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl">
          {/* Titre 404 */}
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6 tracking-tight">
              ... Erreur 404 ...
            </h1>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 leading-tight">
              Désolé, page
            </h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 leading-tight">
              introuvable
            </h3>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-center mb-8 text-lg leading-relaxed">
            Accédez aux autres sections pour en savoir plus sur MySubito
          </p>

          {/* Navigation links */}
          <div className="space-y-3">
            {/* Accueil */}
            <Link
              href="/"
              className="block bg-gray-50 text-gray-900 p-6 rounded-2xl hover:bg-gray-100 transition-all duration-300 group cursor-pointer border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-1 text-[#f24c74]">
                    Accueil
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Découvrez nos services de transport premium
                  </p>
                </div>
                <div className="w-10 h-10 bg-[#f24c74] rounded-full flex items-center justify-center ml-4">
                  <svg
                    className="w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Transfert Aéroport */}
            <Link
              href="/transfert-aeroport"
              className="block bg-gray-50 text-gray-900 p-6 rounded-2xl hover:bg-gray-100 transition-all duration-300 group cursor-pointer border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-1 text-gray-900">
                    Transfert Aéroport
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Transport vers et depuis l&apos;aéroport
                  </p>
                </div>
                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center ml-4">
                  <svg
                    className="w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Inter-villes */}
            <Link
              href="/inter_villes"
              className="block bg-gray-50 text-gray-900 p-6 rounded-2xl hover:bg-gray-100 transition-all duration-300 group cursor-pointer border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-1 text-gray-900">
                    Inter-villes
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Trajets longue distance entre villes
                  </p>
                </div>
                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center ml-4">
                  <svg
                    className="w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
