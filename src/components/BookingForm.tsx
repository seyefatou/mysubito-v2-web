"use client";

import { useState } from "react";

export default function BookingForm() {
  const [tripType, setTripType] = useState<"aeroport_shuttle" | "inter_city">(
    "aeroport_shuttle"
  );
  const [roundTrip, setRoundTrip] = useState<"one_way" | "round_trip">(
    "one_way"
  );
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="w-full px-3 rounded-lg  max-w-5xl ml-0 mt-10">
      {/* Blocs 1 et 2 (Haut) */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Bloc 1 : Transfert Aéroport / Inter-Villes */}
        <div className="bg-white rounded-t-lg p-5  w-full md:w-1/3">
          <div className="flex gap-4 justify-start">
            <button
              className={`px-4 py-2 rounded-full font-semibold transition ${
                tripType === "aeroport_shuttle"
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                  : "bg-white-200 text-black"
              }`}
              onClick={() => setTripType("aeroport_shuttle")}
            >
              Transfert Aéroport
            </button>
            <button
              className={`px-4 py-2 rounded-full font-semibold transition ${
                tripType === "inter_city"
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                  : "bg-white-200 text-black"
              }`}
              onClick={() => setTripType("inter_city")}
            >
              Inter-Villes
            </button>
          </div>
        </div>

        {/* Bloc 2 : Aller simple / Aller Retour */}
        <div className="bg-white rounded-t-lg p-5  w-full md:w-1/3 flex justify-end">
          <div className="flex gap-4 mr-13">
            <button
              className={`p-2 rounded-full font-semibold transition ${
                roundTrip === "one_way"
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                  : "bg-white-200 text-black"
              }`}
              onClick={() => setRoundTrip("one_way")}
            >
              Aller - Simple
            </button>
            <button
              className={`p-1 rounded-full font-semibold transition ${
                roundTrip === "round_trip"
                  ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                  : "bg-white-200 text-black"
              }`}
              onClick={() => setRoundTrip("round_trip")}
            >
              Aller - Retour
            </button>
          </div>
        </div>
      </div>

      {/* Bloc 3 : Formulaire */}
      <div className="bg-white rounded-b-lg p-4 shadow-md">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-5 gap-3 divide-x"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Point de départ
            </label>
            <select className="mt-1 block w-full rounded-md px-3 py-2">
              <option>Dakar</option>
              <option>Touba</option>
              <option>Saint-Louis</option>
              <option>Ziguinchor</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Point d’arrivée
            </label>
            <select className="mt-1 block w-full rounded-md px-3 py-2">
              <option>AIBD (Aéroport...)</option>
              <option>Casa</option>
              <option>Saint-Louis</option>
              <option>Ziguinchor</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Date et heure
            </label>
            <input
              type="datetime-local"
              defaultValue="2026-01-02T12:00"
              className="mt-1 block w-full rounded-md px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Personnes
            </label>
            <select className="mt-1 block w-full rounded-md px-3 py-2">
              <option>3 adultes</option>
              <option>2 adultes, 2 enfants</option>
              <option>1 adulte</option>
              <option>4 enfants</option>
            </select>
          </div>

          <div className="flex flex-col justify-end">
            <button
              type="submit"
              className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-medium px-4 py-2 rounded-full hover:bg-pink-800"
            >
              Rechercher
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
