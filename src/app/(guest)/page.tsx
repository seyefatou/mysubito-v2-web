"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function MaintenancePage() {
  const [progress, setProgress] = useState(0); // En %
  const [leftDays, setLeftDays] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const startDate = new Date("2025-08-01T00:00:00");
    const endDate = new Date("2025-08-08T00:00:00");
    const totalDuration = endDate.getTime() - startDate.getTime();

    const interval = setInterval(() => {
      const now = new Date();
      const timePassed = now.getTime() - startDate.getTime();
      const timeLeft = endDate.getTime() - now.getTime();

      const percentage = Math.min((timePassed / totalDuration) * 100, 100);
      const daysLeft = Math.max(Math.ceil(timeLeft / (1000 * 60 * 60 * 24)), 0);

      setProgress(percentage);
      setLeftDays(daysLeft);

      if (percentage >= 100) {
        setIsLoading(false);
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Icône de maintenance */}
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto bg-yellow-100 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-yellow-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>

          {/* Titre principal */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Site en Maintenance
          </h1>

          {/* Sous-titre */}
          <p className="text-xl text-gray-600 mb-8">
            Nous travaillons actuellement pour améliorer votre expérience.
            <br />
            Merci de votre patience.
          </p>

          {/* Barre de progression */}
          <div className="mb-8">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full animate-pulse"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Progression: {progress.toFixed(2)}%
            </p>
          </div>

          {/* Informations supplémentaires */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Que se passe-t-il ?
            </h2>
            <div className="space-y-3 text-left">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-600">
                  Mise à jour des systèmes de sécurité
                </p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-600">Optimisation des performances</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-600">
                  Amélioration de l&apos;interface utilisateur
                </p>
              </div>
            </div>
          </div>

          {/* Temps estimé */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <p className="text-gray-800">
              <span className="font-semibold">Temps estimé :</span> {leftDays}{" "}
              jours
            </p>
          </div>

          {/* Liens de contact */}
          <div className="space-y-4">
            <p className="text-gray-600">
              Besoin d&apos;aide urgente ? Contactez-nous :
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="https://wa.link/usmljc"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Link>
              <button
                title="Actualiser"
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} MySubito. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    );
  }
}
