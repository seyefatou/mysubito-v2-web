"use client";

import React from "react";

export default function TestimonialSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Témoignage */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <span className="text-pink-600 font-bold text-xl">S</span>
              </div>
              <div className="flex-1">
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  &quot;J&apos;ai réservé un transfert de Dakar à Saint-Louis,
                  tout s&apos;est déroulé parfaitement. Véhicule confortable,
                  chauffeur ponctuel et très professionnel. Je recommande
                  vivement ce service, surtout pour les voyages inter-villes
                  !&quot;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">
                      Mme Awa Ndiaye
                    </p>
                    <p className="text-sm text-gray-500">Dakar, Sénégal</p>
                  </div>
                  <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">S</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* App Download */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Téléchargez notre application
            </h3>
            <p className="text-gray-600 mb-8">
              Réservez vos transferts en quelques clics et suivez votre
              chauffeur en temps réel.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2">
                <span>GET IT ON</span>
                <span className="text-sm">Google Play</span>
              </button>
              <button className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2">
                <span>Download on the</span>
                <span className="text-sm">App Store</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
