"use client";

import React, { useState } from "react";
import {
  Plane,
  Hotel,
  Shield,
  FileText,
  User,
  Map,
  CheckCircle,
  Loader,
} from "lucide-react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import Header from "@/components/Header";
import HeroSectionAssistanceVisa from "@/components/heroSection-assistance-visa";
import { calculateVisaAssistancePrice, formatPrice } from "@/lib/visaAssistanceService";

export default function VisaAssistanceForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    services: {
      billet: false,
      hotel: false,
      assurance: false,
    },
    prenom: "",
    nom: "",
    numeroPasseport: "",
    dateNaissance: "",
    nationalite: "",
    telephoneWhatsApp: "",
    email: "",
    clientAddress: "",
    paysDestination: "",
    villeDestination: "",
    dateDepart: "",
    dateRetour: "",
    motifVoyage: "",
    motifAutre: "",
    categorieHotel: "",
    nombrePersonnes: "1",
    typeChambre: "",
    precisionsHotel: "",
    paymentMethod: "bank_transfer",
  });

  const [phone, setPhone] = useState("+221 ");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = [
    { id: "services", title: "Services", icon: FileText },
    { id: "informations", title: "Informations", icon: User },
    { id: "voyage", title: "Voyage", icon: Map },
    { id: "resume", title: "Résumé", icon: CheckCircle },
  ];

  // Calcul du prix total
  const totalPrice = calculateVisaAssistancePrice({
    flightTicket: formData.services.billet,
    hotelReservation: formData.services.hotel,
    travelInsurance: formData.services.assurance,
  });

  const handleServiceChange = (service: keyof typeof formData.services) => {
    setFormData((prev) => ({
      ...prev,
      services: {
        ...prev.services,
        [service]: !prev.services[service],
      },
    }));
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Fonctions de validation
  const isStep1Complete = () => {
    return Object.values(formData.services).includes(true);
  };

  const isStep2Complete = () => {
    return (
      formData.prenom.trim() !== "" &&
      formData.nom.trim() !== "" &&
      formData.numeroPasseport.trim() !== "" &&
      formData.nationalite.trim() !== "" &&
      formData.dateNaissance !== "" &&
      phone.trim() !== "" &&
      phone !== "+221 " &&
      formData.email.trim() !== "" &&
      /\S+@\S+\.\S+/.test(formData.email) &&
      formData.clientAddress.trim() !== ""
    );
  };

  const isStep3Complete = () => {
    const baseFieldsComplete =
      formData.paysDestination.trim() !== "" &&
      formData.villeDestination.trim() !== "" &&
      formData.dateDepart !== "" &&
      formData.dateRetour !== "" &&
      formData.motifVoyage !== "";

    const motifAutreComplete =
      formData.motifVoyage !== "autre" || formData.motifAutre.trim() !== "";

    const hotelFieldsComplete =
      !formData.services.hotel || formData.nombrePersonnes !== "";

    return baseFieldsComplete && motifAutreComplete && hotelFieldsComplete;
  };

  const validateStep1 = () => {
    if (!Object.values(formData.services).includes(true)) {
      setErrors({ services: "Veuillez sélectionner au moins un service" });
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.prenom.trim()) newErrors.prenom = "Ce champ est obligatoire";
    if (!formData.nom.trim()) newErrors.nom = "Ce champ est obligatoire";
    if (!formData.numeroPasseport.trim())
      newErrors.numeroPasseport = "Ce champ est obligatoire";
    if (!formData.nationalite.trim())
      newErrors.nationalite = "Ce champ est obligatoire";
    if (!formData.dateNaissance)
      newErrors.dateNaissance = "Ce champ est obligatoire";
    if (!phone.trim() || phone === "+221 ")
      newErrors.telephoneWhatsApp = "Ce champ est obligatoire";
    if (!formData.email.trim()) newErrors.email = "Ce champ est obligatoire";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email invalide";
    if (!formData.clientAddress.trim())
      newErrors.clientAddress = "Ce champ est obligatoire";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.paysDestination.trim())
      newErrors.paysDestination = "Ce champ est obligatoire";
    if (!formData.villeDestination.trim())
      newErrors.villeDestination = "Ce champ est obligatoire";
    if (!formData.dateDepart) newErrors.dateDepart = "Ce champ est obligatoire";
    if (!formData.dateRetour) newErrors.dateRetour = "Ce champ est obligatoire";
    if (!formData.motifVoyage)
      newErrors.motifVoyage = "Ce champ est obligatoire";

    if (formData.motifVoyage === "autre" && !formData.motifAutre.trim()) {
      newErrors.motifAutre = "Veuillez préciser le motif";
    }

    if (formData.services.hotel && !formData.nombrePersonnes) {
      newErrors.nombrePersonnes = "Ce champ est obligatoire";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    let isValid = true;

    switch (currentStep) {
      case 1:
        isValid = validateStep1();
        break;
      case 2:
        isValid = validateStep2();
        break;
      case 3:
        isValid = validateStep3();
        break;
    }

    if (isValid && currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Fonction pour soumettre le formulaire à l'API
const submitForm = async () => {
  try {
    setIsSubmitting(true);
    setSubmitError(null);

    // Utilisez la même URL que pour l'aéroport
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/v1";
    const API_URL = `${API_BASE_URL}/bookings/visa-assistance`;
    
    console.log("URL de l'API:", API_URL);

    // Validation finale avant envoi
    if (!isStep3Complete()) {
      setSubmitError("Veuillez compléter toutes les informations obligatoires");
      setIsSubmitting(false);
      return;
    }

    // Préparer les données pour l'API
    const apiPayload = {
      clientName: `${formData.prenom} ${formData.nom}`.trim(),
      clientEmail: formData.email || undefined,
      clientPhone: phone,
      clientAddress: formData.clientAddress,
      flightTicket: formData.services.billet,
      hotelReservation: formData.services.hotel,
      travelInsurance: formData.services.assurance,
      numeroPasseport: formData.numeroPasseport,
      dateNaissance: formData.dateNaissance,
      nationalite: formData.nationalite,
      paysDestination: formData.paysDestination,
      villeDestination: formData.villeDestination,
      dateDepart: formData.dateDepart,
      dateRetour: formData.dateRetour || undefined,
      motifVoyage: formData.motifVoyage,
      motifAutre: formData.motifAutre || undefined,
      categorieHotel: formData.categorieHotel || undefined,
      nombrePersonnes: parseInt(formData.nombrePersonnes) || 1,
      typeChambre: formData.typeChambre || undefined,
      precisionsHotel: formData.precisionsHotel || undefined,
      paymentMethod: formData.paymentMethod || "bank_transfer",
    };

    console.log("Payload envoyé à l'API:", apiPayload);

    // Appeler l'API avec la même structure que l'aéroport
    const response = await fetch(`${API_BASE_URL}/bookings/visa-assistance`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Si vous avez besoin d'authentification, ajoutez le token ici
        // ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(apiPayload),
    });

    console.log("Status de la réponse:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Détails de l'erreur:", errorText);
      throw new Error(`Erreur HTTP: ${response.status} - ${errorText}`);
    }

    const responseData = await response.json();
    console.log("Réponse de l'API:", responseData);

    if (response.status === 201 || response.status === 200) {
      setSubmitSuccess(true);
      // Réinitialiser le formulaire après succès
      setFormData({
        services: { billet: false, hotel: false, assurance: false },
        prenom: "",
        nom: "",
        numeroPasseport: "",
        dateNaissance: "",
        nationalite: "",
        telephoneWhatsApp: "",
        email: "",
        clientAddress: "",
        paysDestination: "",
        villeDestination: "",
        dateDepart: "",
        dateRetour: "",
        motifVoyage: "",
        motifAutre: "",
        categorieHotel: "",
        nombrePersonnes: "1",
        typeChambre: "",
        precisionsHotel: "",
        paymentMethod: "bank_transfer",
      });
      setPhone("+221 ");
    } else {
      throw new Error(responseData.message || "Erreur lors de la soumission");
    }
  } catch (error) {
    console.error("Erreur détaillée:", error);
    
    let errorMessage = "Une erreur est survenue lors de la soumission de votre demande. Veuillez réessayer.";
    
    if (error instanceof Error) {
      if (error.message.includes("404")) {
        errorMessage = "Endpoint non trouvé. Vérifiez que la route '/bookings/visa-assistance' existe sur votre API.";
      } else if (error.message.includes("Failed to fetch") || error.message.includes("Network Error")) {
        errorMessage = "Impossible de se connecter au serveur. Vérifiez que votre backend est démarré sur le port 3000.";
      } else if (error.message.includes("400")) {
        errorMessage = "Données invalides. Veuillez vérifier les informations saisies.";
      } else if (error.message.includes("500")) {
        errorMessage = "Erreur serveur. Veuillez réessayer dans quelques instants.";
      } else {
        errorMessage = error.message;
      }
    }
    
    setSubmitError(errorMessage);
  } finally {
    setIsSubmitting(false);
  }
};

  const getStepClass = (index: number) => {
    if (currentStep > index + 1) {
      return "text-emerald-600 before:border-emerald-600 before:bg-emerald-600";
    } else if (currentStep === index + 1) {
      return "text-pink-500 before:border-pink-500 before:bg-pink-500";
    } else {
      return "text-gray-400 before:border-gray-400 before:bg-white";
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (submitSuccess) {
    return (
      <div className="w-full max-w-full text-center bg-gradient-to-br from-gray-50 to-white min-h-screen">
        <Header />
        <HeroSectionAssistanceVisa />
        
        <div className="relative px-3 -mt-32 md:-mt-40 z-20">
          <div className="flex flex-wrap -mx-3">
            <div className="w-full max-w-full px-3 m-auto lg:w-8/12">
              <div className="p-8 bg-white border-0 rounded-3xl shadow-xl">
                <div className="text-center">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Demande envoyée avec succès !
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Votre demande d'assistance visa a été soumise avec succès. 
                    Notre équipe vous contactera sous 2 heures ouvrées via WhatsApp.
                  </p>
                  <p className="text-lg font-semibold text-gray-700 mb-2">
                    Prix total : {formatPrice(totalPrice)}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitSuccess(false);
                      setCurrentStep(1);
                    }}
                    className="inline-block px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                  >
                    Faire une nouvelle demande
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-full text-center bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <Header />
      <HeroSectionAssistanceVisa />

      <div className="relative px-3 -mt-32 md:-mt-40 z-20">
        <h5 className="font-normal text-gray-500 mb-8">
          Obtenez rapidement vos attestations de réservation et assurance voyage
        </h5>

        {/* Affichage du prix total */}
        <div className="mb-4 text-center">
          <div className="inline-block bg-white px-6 py-3 rounded-lg shadow-md">
            <span className="text-gray-600 font-medium">Prix total estimé : </span>
            <span className="text-xl font-bold text-pink-500">
              {formatPrice(totalPrice)}
            </span>
          </div>
        </div>

        <div className="mb-12">
          <div className="flex flex-wrap -mx-3">
            <div className="w-full max-w-full px-3 mx-auto my-12 lg:w-8/12">
              <div className="grid grid-cols-4 gap-4">
                {steps.map((step, index) => {
                  const IconComponent = step.icon;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      className={`relative flex flex-col items-center justify-start m-0 cursor-pointer shadow-2xl border-2 rounded-lg h-24 pt-6 outline-none transition-all ease-linear 
                     ${getStepClass(index)}`}
                      title={step.title}
                    >
                      <IconComponent className="w-6 h-6 mb-1" />
                      <span className="text-sm font-medium">{step.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3">
            <div className="w-full max-w-full px-3 m-auto lg:w-8/12">
              <form className="relative mb-32">
                {/* Étape 1: Services demandés */}
                <div
                  className={`absolute top-0 left-0 flex flex-col w-full h-auto min-w-0 p-8 bg-white border-0 rounded-3xl shadow-xl ${
                    currentStep === 1
                      ? "visible opacity-100 z-10"
                      : "invisible h-0 opacity-0 z-0"
                  }`}
                >
                  <div className="flex flex-wrap -mx-3 text-center">
                    <div className="w-10/12 max-w-full px-3 mx-auto">
                      <h5 className="font-semibold text-xl mb-2 text-gray-800">
                        Quels services souhaitez-vous ?
                      </h5>
                      <p className="text-gray-600">
                        Sélectionnez les services dont vous avez besoin pour
                        votre dossier de voyage
                      </p>
                    </div>
                  </div>

                  {errors.services && (
                    <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                      {errors.services}
                    </div>
                  )}

                  <div className="flex flex-wrap justify-center mt-8 -mx-3">
                    {[
                      {
                        id: "billet",
                        label: "Billet d'avion",
                        icon: Plane,
                        color: "blue",
                        description: "Attestation de réservation",
                      },
                      {
                        id: "hotel",
                        label: "Hôtel",
                        icon: Hotel,
                        color: "emerald",
                        description: "Attestation de réservation",
                      },
                      {
                        id: "assurance",
                        label: "Assurance",
                        icon: Shield,
                        color: "purple",
                        description: "Assurance voyage agréée",
                      },
                    ].map((service) => (
                      <div
                        key={service.id}
                        className="w-full max-w-full px-3 sm:w-4/12 mb-6"
                      >
                        <input
                          id={service.id}
                          type="checkbox"
                          checked={
                            formData.services[
                              service.id as keyof typeof formData.services
                            ]
                          }
                          onChange={() =>
                            handleServiceChange(
                              service.id as keyof typeof formData.services
                            )
                          }
                          className="absolute opacity-0 peer"
                        />
                        <label
                          htmlFor={service.id}
                          className={`inline-block px-6 py-8 mb-2 font-semibold text-center uppercase align-middle transition-all bg-white border-2 border-solid rounded-2xl shadow-md cursor-pointer group hover:shadow-lg hover:-translate-y-1 peer-checked:bg-gradient-to-r peer-checked:from-pink-500 peer-checked:to-orange-400 border-${service.color}-200 text-${service.color}-600 hover:border-${service.color}-300 peer-checked:text-white w-full`}
                        >
                          <service.icon className="w-10 h-10 mx-auto mb-3" />
                          <span className="block text-sm">{service.label}</span>
                        </label>
                        <h6 className="select-none text-gray-500 text-xs font-medium">
                          {service.description}
                        </h6>
                      </div>
                    ))}
                  </div>

                  <div className="flex mt-8">
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!isStep1Complete()}
                      className="inline-block px-8 py-4 mb-0 ml-auto font-semibold text-white uppercase align-middle transition-all border-0 rounded-2xl cursor-pointer hover:shadow-lg hover:-translate-y-0.5 bg-gradient-to-r from-pink-500 to-orange-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      Suivant
                    </button>
                  </div>
                </div>

                {/* Étape 2: Informations personnelles */}
                <div
                  className={`absolute top-0 left-0 flex flex-col w-full h-auto min-w-0 p-8 bg-white border-0 rounded-3xl shadow-xl ${
                    currentStep === 2
                      ? "visible opacity-100 z-10"
                      : "invisible h-0 opacity-0 z-0"
                  }`}
                >
                  <div className="flex flex-wrap -mx-3 text-center">
                    <div className="w-10/12 max-w-full px-3 mx-auto">
                      <h5 className="font-semibold text-xl mb-2 text-gray-800">
                        Informations personnelles
                      </h5>
                      <p className="text-gray-600">
                        Renseignez vos informations telles qu&apos;elles
                        apparaissent sur votre passeport
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    {[
                      {
                        id: "prenom",
                        label: "Prénom(s)*",
                        placeholder: "Conforme au passeport",
                        type: "text",
                      },
                      {
                        id: "nom",
                        label: "Nom complet*",
                        placeholder: "Conforme au passeport",
                        type: "text",
                      },
                      {
                        id: "numeroPasseport",
                        label: "Numéro de passeport*",
                        placeholder: "N° passeport",
                        type: "text",
                      },
                      {
                        id: "nationalite",
                        label: "Nationalité*",
                        placeholder: "Votre nationalité",
                        type: "text",
                      },
                    ].map((field) => (
                      <div key={field.id}>
                        <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          value={
                            formData[
                              field.id as keyof typeof formData
                            ] as string
                          }
                          onChange={(e) =>
                            handleInputChange(field.id, e.target.value)
                          }
                          placeholder={field.placeholder}
                          className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                            errors[field.id]
                              ? "border-red-500"
                              : "border-gray-200"
                          }`}
                          required
                        />
                        {errors[field.id] && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors[field.id]}
                          </p>
                        )}
                      </div>
                    ))}

                    {/* Date de naissance personnalisée */}
                    <div>
                      <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                        Date de naissance*
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={formData.dateNaissance}
                          onChange={(e) =>
                            handleInputChange("dateNaissance", e.target.value)
                          }
                          className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                            errors.dateNaissance
                              ? "border-red-500"
                              : "border-gray-200"
                          }`}
                          required
                        />
                      </div>
                      {errors.dateNaissance && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.dateNaissance}
                        </p>
                      )}
                      {formData.dateNaissance && !errors.dateNaissance && (
                        <p className="mt-1 text-xs text-gray-500">
                          {formatDate(formData.dateNaissance)}
                        </p>
                      )}
                    </div>

                    {/* Téléphone avec indicatifs */}
                    <div>
                      <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                        Téléphone WhatsApp*
                      </label>
                      <div
                        className={`react-tel-input ${errors.telephoneWhatsApp ? "error" : ""}`}
                      >
                        <PhoneInput
                          defaultCountry="sn"
                          value={phone}
                          onChange={(phone) => {
                            setPhone(phone);
                            if (errors.telephoneWhatsApp) {
                              setErrors((prev) => {
                                const newErrors = { ...prev };
                                delete newErrors.telephoneWhatsApp;
                                return newErrors;
                              });
                            }
                          }}
                          inputClassName="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                          className="border-2 border-gray-200 rounded-l-xl"
                          placeholder="77 123 45 67"
                        />
                      </div>
                      {errors.telephoneWhatsApp && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.telephoneWhatsApp}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                        Adresse email*
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        placeholder="votre@email.com"
                        className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                          errors.email ? "border-red-500" : "border-gray-200"
                        }`}
                        required
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                        Adresse complète*
                      </label>
                      <input
                        type="text"
                        value={formData.clientAddress}
                        onChange={(e) =>
                          handleInputChange("clientAddress", e.target.value)
                        }
                        placeholder="Votre adresse complète"
                        className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                          errors.clientAddress ? "border-red-500" : "border-gray-200"
                        }`}
                        required
                      />
                      {errors.clientAddress && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.clientAddress}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex mt-8">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="inline-block px-6 py-4 mb-0 font-semibold text-gray-700 uppercase align-middle transition-all border-2 border-gray-200 rounded-2xl cursor-pointer bg-gray-200 hover:bg-gray-100 hover:-translate-y-0.5"
                    >
                      Précédent
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!isStep2Complete()}
                      className="inline-block px-8 py-4 mb-0 ml-auto font-semibold text-white uppercase align-middle transition-all border-0 rounded-2xl cursor-pointer hover:shadow-lg hover:-translate-y-0.5 bg-gradient-to-r from-pink-500 to-orange-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      Suivant
                    </button>
                  </div>
                </div>

                {/* Étape 3: Détails du voyage */}
                <div
                  className={`absolute top-0 left-0 flex flex-col w-full h-auto min-w-0 p-8 bg-white border-0 rounded-3xl shadow-xl ${
                    currentStep === 3
                      ? "visible opacity-100 z-10"
                      : "invisible h-0 opacity-0 z-0"
                  }`}
                >
                  <div className="flex flex-wrap -mx-3 text-center">
                    <div className="w-10/12 max-w-full px-3 mx-auto">
                      <h5 className="font-semibold text-xl mb-2 text-gray-800">
                        Détails du voyage
                      </h5>
                      <p className="text-gray-600">
                        Renseignez les informations concernant votre voyage
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    {[
                      {
                        id: "paysDestination",
                        label: "Pays de destination*",
                        placeholder: "Pays de destination",
                        type: "text",
                      },
                      {
                        id: "villeDestination",
                        label: "Ville(s) de destination*",
                        placeholder: "Villes visitées",
                        type: "text",
                      },
                    ].map((field) => (
                      <div key={field.id}>
                        <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          value={
                            formData[
                              field.id as keyof typeof formData
                            ] as string
                          }
                          onChange={(e) =>
                            handleInputChange(field.id, e.target.value)
                          }
                          placeholder={field.placeholder}
                          className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                            errors[field.id]
                              ? "border-red-500"
                              : "border-gray-200"
                          }`}
                          required
                        />
                        {errors[field.id] && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors[field.id]}
                          </p>
                        )}
                      </div>
                    ))}

                    {/* Dates personnalisées */}
                    <div>
                      <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                        Date de départ*
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={formData.dateDepart}
                          onChange={(e) =>
                            handleInputChange("dateDepart", e.target.value)
                          }
                          className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                            errors.dateDepart
                              ? "border-red-500"
                              : "border-gray-200"
                          }`}
                          required
                        />
                      </div>
                      {errors.dateDepart && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.dateDepart}
                        </p>
                      )}
                      {formData.dateDepart && !errors.dateDepart && (
                        <p className="mt-1 text-xs text-gray-500">
                          {formatDate(formData.dateDepart)}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                        Date de retour*
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={formData.dateRetour}
                          onChange={(e) =>
                            handleInputChange("dateRetour", e.target.value)
                          }
                          className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                            errors.dateRetour
                              ? "border-red-500"
                              : "border-gray-200"
                          }`}
                          required
                        />
                      </div>
                      {errors.dateRetour && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.dateRetour}
                        </p>
                      )}
                      {formData.dateRetour && !errors.dateRetour && (
                        <p className="mt-1 text-xs text-gray-500">
                          {formatDate(formData.dateRetour)}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                        Motif du voyage*
                      </label>
                      <select
                        value={formData.motifVoyage}
                        onChange={(e) =>
                          handleInputChange("motifVoyage", e.target.value)
                        }
                        className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                          errors.motifVoyage
                            ? "border-red-500"
                            : "border-gray-200"
                        }`}
                        required
                      >
                        <option value="">Sélectionnez un motif</option>
                        <option value="tourisme">Tourisme</option>
                        <option value="affaires">Affaires</option>
                        <option value="etudes">Études</option>
                        <option value="visite-familiale">
                          Visite familiale
                        </option>
                        <option value="autre">Autre</option>
                      </select>
                      {errors.motifVoyage && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.motifVoyage}
                        </p>
                      )}
                    </div>

                    {formData.motifVoyage === "autre" && (
                      <div className="md:col-span-2">
                        <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                          Précisez le motif*
                        </label>
                        <input
                          type="text"
                          value={formData.motifAutre}
                          onChange={(e) =>
                            handleInputChange("motifAutre", e.target.value)
                          }
                          placeholder="Précisez le motif de votre voyage"
                          className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                            errors.motifAutre
                              ? "border-red-500"
                              : "border-gray-200"
                          }`}
                          required
                        />
                        {errors.motifAutre && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors.motifAutre}
                          </p>
                        )}
                      </div>
                    )}

                    {formData.services.hotel && (
                      <>
                        <div className="md:col-span-2 mt-6 pt-6 border-t border-gray-200">
                          <h6 className="font-semibold text-lg text-gray-700 mb-4">
                            Détails de l&apos;hébergement
                          </h6>
                        </div>

                        {[
                          {
                            id: "categorieHotel",
                            label: "Catégorie d'hôtel",
                            type: "select",
                            options: [
                              { value: "", label: "Sélectionnez" },
                              { value: "economique", label: "Économique" },
                              { value: "standard", label: "Standard" },
                              {
                                value: "haut-de-gamme",
                                label: "Haut de gamme",
                              },
                            ],
                          },
                          {
                            id: "nombrePersonnes",
                            label: "Nombre de personnes*",
                            type: "number",
                            placeholder: "Nombre",
                            required: true,
                          },
                          {
                            id: "typeChambre",
                            label: "Type de chambre",
                            type: "select",
                            options: [
                              { value: "", label: "Sélectionnez" },
                              { value: "single", label: "Single" },
                              { value: "double", label: "Double" },
                              { value: "twin", label: "Twin" },
                            ],
                          },
                        ].map((field) => (
                          <div key={field.id}>
                            <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                              {field.label}
                            </label>
                            {field.type === "select" ? (
                              <select
                                value={
                                  formData[
                                    field.id as keyof typeof formData
                                  ] as string
                                }
                                onChange={(e) =>
                                  handleInputChange(field.id, e.target.value)
                                }
                                className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                                  errors[field.id]
                                    ? "border-red-500"
                                    : "border-gray-200"
                                }`}
                                required={field.required}
                              >
                                {field.options?.map((option) => (
                                  <option
                                    key={option.value}
                                    value={option.value}
                                  >
                                    {option.label}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <input
                                type={field.type}
                                value={
                                  formData[
                                    field.id as keyof typeof formData
                                  ] as string
                                }
                                onChange={(e) =>
                                  handleInputChange(field.id, e.target.value)
                                }
                                placeholder={field.placeholder}
                                className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all ${
                                  errors[field.id]
                                    ? "border-red-500"
                                    : "border-gray-200"
                                }`}
                                required={field.required}
                              />
                            )}
                            {errors[field.id] && (
                              <p className="mt-1 text-xs text-red-500">
                                {errors[field.id]}
                              </p>
                            )}
                          </div>
                        ))}

                        <div className="md:col-span-2">
                          <label className="mb-2 ml-1 font-semibold text-sm text-gray-700">
                            Précisions
                          </label>
                          <textarea
                            value={formData.precisionsHotel}
                            onChange={(e) =>
                              handleInputChange(
                                "precisionsHotel",
                                e.target.value
                              )
                            }
                            placeholder="Régime alimentaire, accessibilité, etc."
                            rows={3}
                            className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                          />
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex mt-8">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="inline-block px-6 py-4 mb-0 font-semibold text-gray-700 uppercase align-middle transition-all border-2 border-gray-300 rounded-2xl cursor-pointer hover:bg-gray-50 hover:-translate-y-0.5"
                    >
                      Précédent
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!isStep3Complete()}
                      className="inline-block px-8 py-4 mb-0 ml-auto font-semibold text-white uppercase align-middle transition-all border-0 rounded-2xl cursor-pointer hover:shadow-lg hover:-translate-y-0.5 bg-gradient-to-r from-pink-500 to-orange-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      Suivant
                    </button>
                  </div>
                </div>

                {/* Étape 4: Résumé */}
                <div
                  className={`absolute top-0 left-0 flex flex-col w-full h-auto min-w-0 p-6 bg-white border-0 rounded-2xl shadow-lg ${
                    currentStep === 4
                      ? "visible opacity-100 z-10"
                      : "invisible h-0 opacity-0 z-0"
                  }`}
                >
                  <div className="flex flex-wrap -mx-3 text-center">
                    <div className="w-10/12 max-w-full px-3 mx-auto">
                      <h5 className="font-normal text-lg mb-2">
                        Résumé de votre demande
                      </h5>
                      <p className="text-gray-600">
                        Vérifiez les informations avant de soumettre votre
                        demande
                      </p>
                    </div>
                  </div>

                  {submitError && (
                    <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                      {submitError}
                    </div>
                  )}

                  <div className="mt-6 text-left space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h6 className="font-bold mb-3 text-gray-700">
                        Services demandés:
                      </h6>
                      <ul className="list-disc list-inside text-sm text-gray-600">
                        {formData.services.billet && (
                          <li>
                            Attestation de réservation de billet d&apos;avion
                          </li>
                        )}
                        {formData.services.hotel && (
                          <li>Attestation de réservation d&apos;hôtel</li>
                        )}
                        {formData.services.assurance && (
                          <li>Assurance voyage</li>
                        )}
                      </ul>
                      <div className="mt-2 pt-2 border-t border-gray-200">
                        <strong>Prix total: {formatPrice(totalPrice)}</strong>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h6 className="font-bold mb-3 text-gray-700">
                        Informations personnelles:
                      </h6>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>
                          <strong>Prénom:</strong> {formData.prenom}
                        </p>
                        <p>
                          <strong>Nom:</strong> {formData.nom}
                        </p>
                        <p>
                          <strong>Passeport:</strong> {formData.numeroPasseport}
                        </p>
                        <p>
                          <strong>Date de naissance:</strong>{" "}
                          {formatDate(formData.dateNaissance)}
                        </p>
                        <p>
                          <strong>Nationalité:</strong> {formData.nationalite}
                        </p>
                        <p>
                          <strong>Téléphone:</strong> {phone}
                        </p>
                        <p>
                          <strong>Email:</strong> {formData.email}
                        </p>
                        <p>
                          <strong>Adresse:</strong> {formData.clientAddress}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h6 className="font-bold mb-3 text-gray-700">
                        Détails du voyage:
                      </h6>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>
                          <strong>Destination:</strong>{" "}
                          {formData.paysDestination} -{" "}
                          {formData.villeDestination}
                        </p>
                        <p>
                          <strong>Dates:</strong> Du {formatDate(formData.dateDepart)} au{" "}
                          {formatDate(formData.dateRetour)}
                        </p>
                        <p>
                          <strong>Motif:</strong> {formData.motifVoyage}
                          {formData.motifAutre && ` - ${formData.motifAutre}`}
                        </p>

                        {formData.services.hotel && (
                          <>
                            <p>
                              <strong>Hôtel:</strong> {formData.categorieHotel}{" "}
                              - {formData.typeChambre}
                            </p>
                            <p>
                              <strong>Personnes:</strong>{" "}
                              {formData.nombrePersonnes}
                            </p>
                            {formData.precisionsHotel && (
                              <p>
                                <strong>Précisions:</strong>{" "}
                                {formData.precisionsHotel}
                              </p>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex mt-8">
                    <button
                      type="button"
                      onClick={prevStep}
                      disabled={isSubmitting}
                      className="inline-block px-6 py-3 mb-0 font-bold text-right uppercase align-middle transition-all border-0 rounded-full cursor-pointer hover:scale-105 bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:opacity-50"
                    >
                      Précédent
                    </button>
                    <button
                      type="button"
                      onClick={submitForm}
                      disabled={isSubmitting}
                      className="inline-block px-8 py-3 mb-0 ml-auto font-bold text-right text-white uppercase align-middle transition-all border-0 rounded-full cursor-pointer hover:scale-105 bg-gradient-to-r from-pink-500 to-orange-400 hover:bg-pink-700 disabled:opacity-50 flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader className="w-4 h-4 animate-spin mr-2" />
                          Envoi en cours...
                        </>
                      ) : (
                        "Soumettre la demande"
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}