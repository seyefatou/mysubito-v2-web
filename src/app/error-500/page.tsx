"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Home, RefreshCw, Phone, Clock, AlertTriangle } from "lucide-react";
import Image from "next/image";

export default function Error500() {
  const handleRetry = () => {
    window.location.reload();
  };

  const handleGoHome = () => {
    window.location.href = "/";
  };

  const handleContact = () => {
    window.location.href = "mailto:contact@mysubito.sn";
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* En-tête avec logo */}
        <div className="text-center mb-8">
          <div className="mb-4 flex flex-row items-center justify-center gap-4">
            <Image
              src="/assets/logo/logo_subito.png"
              alt="My Subito Logo"
              className="w-20 h-14 object-contain"
              width={100}
              height={100}
            />
            <h1 className="mb-2 text-2xl">Mysubito</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Services de transport au Sénégal
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Card principale d'erreur */}
          <Card className="mb-8">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <div className="mx-auto w-16 h-16 bg-gradient-to-r from-[rgba(243,192,204,0.3)] to-[rgba(246,119,115,0.3)] rounded-full flex items-center justify-center mb-4">
                  <AlertTriangle className="w-8 h-8 text-pink-700" />
                </div>
                {/* <Badge fontVariant="destructive" className="mb-4">
                  Erreur 500 - Problème serveur
                </Badge> */}
                <h2 className="mb-4 text-pink-700">
                  Problème technique temporaire
                </h2>
              </div>

              <div className="space-y-4 text-muted-foreground mb-8">
                <p>
                  Nous rencontrons actuellement un problème technique sur notre
                  plateforme de réservation. Nos équipes travaillent activement
                  pour résoudre cette situation.
                </p>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="flex items-center gap-2 justify-center mb-2">
                    <Clock className="w-4 h-4 text-pink-700" />
                    <span className="text-sm">Que faire en attendant ?</span>
                  </div>
                  <ul className="text-left space-y-2 max-w-md mx-auto text-sm">
                    <li>• Contactez-nous directement par téléphone</li>
                    <li>• Réessayez dans quelques minutes</li>
                    <li>• Vérifiez notre statut sur les réseaux sociaux</li>
                    <li>• Pour les urgences, appelez notre ligne 24h/7j</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Bouton Réessayer */}
                <button
                  onClick={handleRetry}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 
                                hover:bg-gray-100 hover:border-gray-400 active:bg-gray-200 transition-colors duration-200"
                >
                  <RefreshCw className="w-4 h-4" />
                  Réessayer
                </button>

                {/* Bouton Accueil */}
                <button
                  onClick={handleGoHome}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-pink-700 text-white 
                                hover:bg-pink-800 active:bg-pink-900 transition-colors duration-200"
                >
                  <Home className="w-4 h-4" />
                  Accueil
                </button>

                {/* Bouton Contact */}
                <button
                  onClick={handleContact}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 
                                hover:bg-gray-100 hover:border-gray-400 active:bg-gray-200 transition-colors duration-200"
                >
                  <Phone className="w-4 h-4" />
                  Contact
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Message d'excuse et alternatives */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <h3 className="mb-4 text-center">
                Nous nous excusons pour la gêne occasionnée
              </h3>
              <div className="text-center space-y-4 text-muted-foreground">
                <p>
                  My Subito s&apos;engage à vous offrir un service de qualité.
                  Ce problème technique est temporaire et sera résolu dans les
                  plus brefs délais.
                </p>
                <div className="bg-gradient-to-r from-[rgba(243,192,204,0.3)] to-[rgba(246,119,115,0.3)] p-4 rounded-lg">
                  <h4 className="mb-2">Réservation urgente ?</h4>
                  <p className="text-sm">
                    Appelez-nous directement au{" "}
                    <strong>+221 XX XX XX XX</strong> pour effectuer votre
                    réservation par téléphone.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Services disponibles par téléphone */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <h3 className="mb-4 text-center">
                Services disponibles par téléphone
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl mb-2">🚐</div>
                  <h4 className="mb-1">Navette Aéroport</h4>
                  <p className="text-sm text-muted-foreground">
                    Réservation immédiate possible
                  </p>
                </div>
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl mb-2">🚗</div>
                  <h4 className="mb-1">Transfert Inter-ville</h4>
                  <p className="text-sm text-muted-foreground">
                    Programmation avancée
                  </p>
                </div>
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl mb-2">🚙</div>
                  <h4 className="mb-1">Véhicule avec Chauffeur</h4>
                  <p className="text-sm text-muted-foreground">
                    Devis personnalisé
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Informations de contact détaillées */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-center">Contactez-nous</h3>
              <div className="bg-gradient-to-r from-[rgba(243,192,204,0.5)] to-[rgba(246,119,115,0.5)] p-4 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p>
                      <strong>My Subito</strong>
                    </p>
                    <p>Service Client & Réservations</p>
                    <p>Email : contact@mysubito.sn</p>
                    <p>Téléphone : +221 XX XX XX XX</p>
                  </div>
                  <div>
                    <p>Horaires : Du lundi au vendredi de 9h à 18h</p>
                    <p>
                      <strong>Urgence 24h/7j : +221 XX XX XX XX</strong>
                    </p>
                    <p>Adresse : Liberté 6, Dakar</p>
                    <p>WhatsApp : +221 XX XX XX XX</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pied de page */}
        <div className="text-center text-sm text-muted-foreground mt-8">
          <p>© 2025 My Subito. Tous droits réservés.</p>
        </div>
      </div>
    </div>
  );
}
