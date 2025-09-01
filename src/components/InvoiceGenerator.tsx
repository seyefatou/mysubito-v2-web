"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { FileText, Download, Printer } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/formatPrice";
import { Booking } from "@/lib/bookingsService";

interface InvoiceGeneratorProps {
  booking: Booking;
  onGenerate?: () => void;
  variant?: "outline" | "default" | "ghost";
  size?: "sm" | "default" | "lg";
  className?: string;
}

export function InvoiceGenerator({
  booking,
  onGenerate,
  variant = "outline",
  size = "default",
  className = "",
}: InvoiceGeneratorProps) {
  const generateInvoice = () => {
    try {
      // Générer un numéro de facture unique
      const invoiceNumber = `FAC-${booking.bookingCode}-${Date.now()}`;
      const currentDate = new Date().toLocaleDateString("fr-FR");

      // Calculer les suppléments
      const supplements = [];
      const totalSupplements = 0;

      if (booking.serviceType === "airport_shuttle" && booking.airportShuttle) {
        const shuttle = booking.airportShuttle;

        // Supplément adresse supplémentaire
        if (shuttle.adresseSupplement && shuttle.adresseSupplement > 0) {
          const supplementPrice = shuttle.adresseSupplement * 5000; // 5000 FCFA par km
          supplements.push({
            description: `Adresse supplémentaire (+${shuttle.adresseSupplement} km)`,
            price: supplementPrice,
          });
          //   totalSupplements += supplementPrice;
        }

        // Suppléments siège bébé
        if (shuttle.siegeBebes > 0) {
          const bebePrice = shuttle.siegeBebes * 5000; // 5000 FCFA par siège bébé
          supplements.push({
            description: `${shuttle.siegeBebes} siège(s) bébé`,
            price: bebePrice,
          });
          //   totalSupplements += bebePrice;
        }

        // Supplément animal de compagnie
        if (shuttle.animalDeCompagnie) {
          supplements.push({
            description: "Animal de compagnie",
            price: 5000, // 5000 FCFA
          });
          //   totalSupplements += 3000;
        }
      }

      if (booking.serviceType === "intercity" && booking.interCityBooking) {
        const interCity = booking.interCityBooking;

        if (interCity.largeBags > 0) {
          const largeBagsPrice = 0;
          supplements.push({
            description: `${interCity.largeBags} grand(s) bagage(s)`,
            price: largeBagsPrice,
          });
          //   totalSupplements += largeBagsPrice;
        }

        // Supplément adresse supplémentaire
        if (interCity.adresseSupplement) {
          supplements.push({
            description: "Adresse supplémentaire",
            price: 5000, // 5000 FCFA
          });
          //   totalSupplements += 5000;
        }

        // Suppléments siège bébé
        if (interCity.siegeBebe) {
          supplements.push({
            description: "Siège bébé",
            price: 5000, // 5000 FCFA
          });
          //   totalSupplements += 5000;
        }

        // Supplément animal de compagnie
        if (interCity.animalCompagnie) {
          supplements.push({
            description: "Animal de compagnie",
            price: 5000, // 5000 FCFA
          });
          //   totalSupplements += 5000;
        }
      }

      // Calculer le prix de base
      let basePrice = 0;
      if (booking.serviceType === "airport_shuttle" && booking.airportShuttle) {
        basePrice = booking.airportShuttle.isOneWay
          ? booking.airportShuttle.trajetAeroport.prixAllerSimple
          : booking.airportShuttle.trajetAeroport.prixAllerRetour;
      } else if (
        booking.serviceType === "intercity" &&
        booking.interCityBooking
      ) {
        basePrice = booking.interCityBooking.isReturnTrip
          ? booking.interCityBooking.trajetInterVille.prixAllerRetour
          : booking.interCityBooking.trajetInterVille.prixAllerSimple;
      } else {
        basePrice = booking.totalPrice;
      }

      const subtotal = basePrice;
      const totalHT = subtotal + totalSupplements;
      const tva = totalHT * 0; // TVA 18%
      const totalTTC = totalHT + tva;

      // Convertir le montant en mots
      const convertToWords = (num: number): string => {
        const units = [
          "",
          "un",
          "deux",
          "trois",
          "quatre",
          "cinq",
          "six",
          "sept",
          "huit",
          "neuf",
        ];
        const teens = [
          "dix",
          "onze",
          "douze",
          "treize",
          "quatorze",
          "quinze",
          "seize",
          "dix-sept",
          "dix-huit",
          "dix-neuf",
        ];
        const tens = [
          "",
          "",
          "vingt",
          "trente",
          "quarante",
          "cinquante",
          "soixante",
          "soixante-dix",
          "quatre-vingt",
          "quatre-vingt-dix",
        ];

        if (num === 0) return "zéro";
        if (num < 10) return units[num];
        if (num < 20) return teens[num - 10];
        if (num < 100) {
          if (num % 10 === 0) return tens[Math.floor(num / 10)];
          if (Math.floor(num / 10) === 7 || Math.floor(num / 10) === 9) {
            return tens[Math.floor(num / 10) - 1] + "-" + teens[num % 10];
          }
          return (
            tens[Math.floor(num / 10)] +
            (num % 10 === 1
              ? " et un"
              : num % 10 > 1
                ? "-" + units[num % 10]
                : "")
          );
        }
        if (num < 1000) {
          const hundreds = Math.floor(num / 100);
          const remainder = num % 100;
          let result =
            hundreds === 1
              ? "cent"
              : units[hundreds] + " cent" + (hundreds > 1 ? "s" : "");
          if (remainder > 0) result += " " + convertToWords(remainder);
          return result;
        }
        if (num < 1000000) {
          const thousands = Math.floor(num / 1000);
          const remainder = num % 1000;
          let result =
            thousands === 1 ? "mille" : convertToWords(thousands) + " mille";
          if (remainder > 0) result += " " + convertToWords(remainder);
          return result;
        }
        return num.toString();
      };

      const invoiceHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Reçu ${invoiceNumber}</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            @page {
              size: A4;
              margin: 15mm;
            }
            
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              background: white;
              color: #333;
              line-height: 1.4;
              font-size: 12px;
            }
            
            .invoice-container {
              width: 100%;
              max-width: 800px;
              margin: 0 auto;
              padding: 20px;
            }
            
            /* En-tête */
            .header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              margin-bottom: 30px;
              border-bottom: 2px solid #f24c74;
              padding-bottom: 20px;
            }
            
            .logo-section {
              flex: 1;
            }
            
            .logo-img {
              width: 120px;
              height: auto;
              margin-bottom: 10px;
            }
            
            .company-info {
              font-size: 11px;
              color: #666;
              line-height: 1.3;
            }
            
            .company-info div {
              margin-bottom: 2px;
            }
            
            .company-name {
              font-weight: bold;
              font-size: 16px;
              color: #333;
              margin-bottom: 5px;
            }
            
            .invoice-title {
              font-size: 28px;
              font-weight: bold;
              color: #f24c74;
              text-align: right;
              margin-bottom: 10px;
            }
            
            /* Informations de la facture */
            .invoice-info {
              text-align: right;
              margin-bottom: 10px;
              font-size: 11px;
            }
            
            .invoice-info div {
              margin-bottom: 2px;
            }
            
            /* Informations client */
            .client-info {
              margin-bottom: 30px;
              font-size: 11px;
            }
            
            .client-name {
              font-weight: bold;
              font-size: 14px;
              color: #333;
              margin-bottom: 5px;
            }
            
            /* Tableau */
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 20px;
              font-size: 11px;
            }
            
            thead {
              background: linear-gradient(to right, #f24c74, #f67773);
              color: white;
            }
            
            th {
              padding: 12px 8px;
              text-align: left;
              font-weight: 600;
              font-size: 11px;
            }
            
            th:last-child {
              text-align: right;
            }
            
            td {
              padding: 10px 8px;
              border-bottom: 1px solid #e0e0e0;
              font-size: 11px;
            }
            
            td:last-child {
              text-align: right;
              font-weight: bold;
            }
            
            .service-type {
              color: #f24c74;
              font-weight: 600;
            }
            
            .supplement-row {
              font-size: 10px;
              color: #666;
              background-color: #f9f9f9;
            }
            
            .supplement-row td {
              padding: 6px 8px;
            }
            
            /* Totaux */
            .totals {
              margin-left: auto;
              width: 250px;
              margin-bottom: 30px;
            }
            
            .total-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              font-size: 11px;
              border-bottom: 1px solid #e0e0e0;
            }
            
            .total-row.final {
              border-top: 2px solid #333;
              padding-top: 10px;
              font-weight: bold;
              font-size: 14px;
              border-bottom: none;
            }
            
            /* Zone signature et footer */
            .bottom-section {
              margin-top: 40px;
            }
            
            /* Footer */
            .footer {
              text-align: center;
              padding-top: 20px;
              font-size: 10px;
              color: #666;
              border-top: 1px solid #e0e0e0;
              margin-top: 30px;
            }
            
            .footer strong {
              color: #333;
            }
            
            /* Signature */
            .signature-section {
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
              margin-top: 40px;
            }
            
            .signature-left {
              flex: 1;
            }
            
            .signature-title {
              font-weight: bold;
              margin-bottom: 15px;
              font-size: 12px;
            }
            
            .stamp-img {
              width: 80px;
              height: auto;
            }
            
            /* Pour l'impression */
            @media print {
              body {
                margin: 0;
              }
              
              .invoice-container {
                padding: 0;
                max-width: none;
              }
            }
          </style>
        </head>
        <body>
          <div class="invoice-container">
            <div class="header">
              <div class="logo-section">
                <img src="/assets/logo/logo_subito.png" alt="MySubito Logo" class="logo-img" />
                <div class="company-info">
                  <div class="company-name">SUBITO INTERNATIONAL SUARL</div>
                  <div>Scat Urbam, Immeuble prestige deco</div>
                  <div><strong>Tel:</strong> (+221) 78 136 36 35 | <strong>Email:</strong> contact@mysubito.net</div>
                  <div><strong>NINEA:</strong> 006939849v2 | <strong>RC:</strong> SN.DKR.2018.B20187</div>
                  <div><strong>Compte BICIS:</strong> SN010 01423 007727000051 26</div>
                </div>
              </div>
              
              <div>
                <h1 class="invoice-title">REÇU</h1>
                <div class="invoice-info">
                  <div><strong>N° Reçu:</strong> ${invoiceNumber}</div>
                  <div><strong>Date:</strong> ${currentDate}</div>
                  <div><strong>N° Réservation:</strong> ${booking.bookingCode}</div>
                </div>
              </div>
            </div>
            
            <div class="client-info">
              <div class="client-name">${booking.clientName}</div>
              <div><strong>Email:</strong> ${booking.clientEmail || "Non renseigné"}</div>
              <div><strong>Téléphone:</strong> ${booking.clientPhone}</div>
              <div><strong>Adresse:</strong> ${booking.clientAddress}</div>
            </div>
            
            <table>
              <thead>
                <tr>
                  <th>Désignation</th>
                  <th>Détails</th>
                  <th>Montant</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="service-type">
                    ${
                      booking.serviceType === "airport_shuttle"
                        ? "Navette Aéroport"
                        : booking.serviceType === "intercity"
                          ? "Transport Inter-Ville"
                          : "Location de Véhicule"
                    }
                  </td>
                  <td>
                    ${
                      booking.serviceType === "airport_shuttle" &&
                      booking.airportShuttle
                        ? `${booking.airportShuttle.trajetAeroport.villeDepart?.name} → ${booking.airportShuttle.trajetAeroport.villeArrivee?.name}`
                        : booking.serviceType === "intercity" &&
                            booking.interCityBooking
                          ? `${booking.interCityBooking.trajetInterVille.villeDepart?.name} → ${booking.interCityBooking.trajetInterVille.villeArrivee?.name}`
                          : `${booking.pickupLocation} → ${booking.returnDate || "Retour"}`
                    }
                    <br>
                    <small>Date: ${new Date(booking.pickupDate).toLocaleDateString("fr-FR")} à ${booking.pickupTime}</small>
                    <br>
                    <small>Passagers: ${booking.passengers}</small>
                  </td>
                  <td>${formatPrice(basePrice)} FCFA</td>
                </tr>
                ${supplements
                  .map(
                    (supplement) => `
                  <tr class="supplement-row">
                    <td>Supplément</td>
                    <td>${supplement.description}</td>
                    <td>${formatPrice(supplement.price)} FCFA</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
            
            <div class="totals">
              <div class="total-row">
                <span>Sous-total</span>
                <span>${formatPrice(subtotal)} FCFA</span>
              </div>
              ${
                totalSupplements > 0
                  ? `
                <div class="total-row">
                  <span>Suppléments</span>
                  <span>${formatPrice(totalSupplements)} FCFA</span>
                </div>
              `
                  : ""
              }
              <div class="total-row">
                <span>Total HT</span>
                <span>${formatPrice(totalHT)} FCFA</span>
              </div>
              <div class="total-row">
                <span>TVA (18%)</span>
                <span>${formatPrice(tva)} FCFA</span>
              </div>
              <div class="total-row final">
                <span>Total TTC</span>
                <span>${formatPrice(totalTTC)} FCFA</span>
              </div>
            </div>
            
            <div class="bottom-section">
              <div class="footer">
                Arrêtée cette facture à la somme de : <strong>${convertToWords(Math.floor(totalTTC))} francs CFA (${formatPrice(totalTTC)})</strong>
              </div>
              
              <div class="signature-section">
                <div class="signature-left">
                  <div class="signature-title">L'équipe Commerciale</div>
                  <img src="/assets/images/tampon.jpg" alt="Tampon Subito" class="stamp-img" />
                </div>
              </div>
            </div>
          </div>
        </body>
        </html>
      `;

      // Ouvrir dans une nouvelle fenêtre pour l'impression/téléchargement PDF
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(invoiceHTML);
        printWindow.document.close();

        // Attendre que le contenu soit chargé avant d'imprimer
        printWindow.onload = () => {
          printWindow.print();
        };
      }

      toast.success("Facture générée avec succès", {
        description: `Facture ${invoiceNumber} prête pour impression`,
      });

      // Appeler le callback si fourni
      if (onGenerate) {
        onGenerate();
      }
    } catch (error) {
      console.error("Erreur lors de la génération de la facture:", error);
      toast.error("Erreur lors de la génération de la facture", {
        description: "Veuillez réessayer",
      });
    }
  };

  return (
    <Button
      onClick={generateInvoice}
      variant={variant}
      size={size}
      className={`flex items-center gap-2 ${className}`}
      disabled={booking.status !== "completed"}
    >
      <FileText className="w-4 h-4" />
      {booking.status === "completed"
        ? "Générer la facture"
        : "Facture disponible après completion"}
    </Button>
  );
}
