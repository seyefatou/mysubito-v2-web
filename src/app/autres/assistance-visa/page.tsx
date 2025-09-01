"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";

export default function VisaAssistanceForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    services: {
      billet: false,
      hotel: false,
      assurance: false
    },
    nomComplet: "",
    prenom: "",
    numeroPasseport: "",
    dateNaissance: "",
    nationalite: "",
    telephoneWhatsApp: "",
    email: "",
    paysDestination: "",
    villeDestination: "",
    dateDepart: "",
    dateRetour: "",
    motifVoyage: "",
    motifAutre: "",
    categorieHotel: "",
    nombrePersonnes: "",
    typeChambre: "",
    precisionsHotel: ""
  });

  const steps = [
    { id: "services", title: "Services" },
    { id: "informations", title: "Informations" },
    { id: "voyage", title: "Voyage" },
    { id: "resume", title: "Résumé" }
  ];

  const handleServiceChange = (service: keyof typeof formData.services) => {
    setFormData(prev => ({
      ...prev,
      services: {
        ...prev.services,
        [service]: !prev.services[service]
      }
    }));
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const submitForm = () => {
    console.log("Formulaire soumis:", formData);
    alert("Merci pour votre demande ! Notre équipe vous contactera sous 2h ouvrées via WhatsApp.");
  };

  const getStepClass = (index: number) => {
    if (currentStep > index + 1) {
      return "text-green-500 before:border-green-500 before:bg-green-500";
    } else if (currentStep === index + 1) {
      return "text-blue-500 before:border-blue-500 before:bg-blue-500";
    } else {
      return "text-gray-400 before:border-gray-400 before:bg-white";
    }
  };

  return (
    <div className="w-full max-w-full px-3 text-center">
      <div className="flex justify-center my-8">
        <img
            src="/assets/logo/logo_subito.png"
            alt="MySubito"
            width={48}
            height={36}
            className=" justify-center items-center"
          />
      </div>
      <h3 className="mt-12 text-2xl font-bold">Demande d'Assistance Visa SUBITO</h3>
      <h5 className="font-normal text-gray-400">
        Obtenez rapidement vos attestations de réservation et assurance voyage
      </h5>
      
      <div className="mb-12">
        <div className="flex flex-wrap -mx-3">
          <div className="w-full max-w-full px-3 mx-auto my-12 lg:w-8/12">
            <div className="grid grid-cols-4 gap-4">
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  type="button"
                  className={`relative m-0 cursor-pointer border-none bg-transparent px-1.5 pb-0.5 pt-5 outline-none transition-all ease-linear before:absolute before:top-0 before:left-1/2 before:z-30 before:box-border before:block before:w-4 before:h-4 before:rounded-full before:-translate-x-1/2 before:border-2 before:border-solid before:transition-all before:ease-linear before:content-[''] ${getStepClass(index)}`}
                  title={step.title}
                >
                  <span className="text-sm">{step.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap -mx-3">
          <div className="w-full max-w-full px-3 m-auto lg:w-8/12">
            <form className="relative mb-32">
              {/* Étape 1: Services demandés */}
              <div
                className={`absolute top-0 left-0 flex flex-col w-full h-auto min-w-0 p-6 bg-white border-0 rounded-2xl shadow-lg ${
                  currentStep === 1 ? "visible opacity-100 z-10" : "invisible h-0 opacity-0 z-0"
                }`}
              >
                <div className="flex flex-wrap -mx-3 text-center">
                  <div className="w-10/12 max-w-full px-3 mx-auto">
                    <h5 className="font-normal text-lg mb-2">Quels services souhaitez-vous ?</h5>
                    <p className="text-gray-600">Sélectionnez les services dont vous avez besoin pour votre dossier de visa</p>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center mt-8 -mx-3">
                  {[
                    { id: "billet", label: "Billet d'avion", icon: "mdi:airplane", color: "blue", description: "Attestation de réservation" },
                    { id: "hotel", label: "Hôtel", icon: "mdi:hotel", color: "green", description: "Attestation de réservation" },
                    { id: "assurance", label: "Assurance", icon: "mdi:shield-check", color: "purple", description: "Assurance voyage agréée" }
                  ].map((service) => (
                    <div key={service.id} className="w-full max-w-full px-3 sm:w-4/12 mb-6">
                      <input
                        id={service.id}
                        type="checkbox"
                        checked={formData.services[service.id as keyof typeof formData.services]}
                        onChange={() => handleServiceChange(service.id as keyof typeof formData.services)}
                        className="absolute opacity-0 peer"
                      />
                      <label
                        htmlFor={service.id}
                        className={`inline-block px-6 py-8 mb-2 font-bold text-center uppercase align-middle transition-all bg-transparent border-2 border-solid rounded-lg shadow-none cursor-pointer group peer-checked:bg-${service.color}-500 hover:scale-105 border-${service.color}-500 text-${service.color}-500 hover:border-${service.color}-500 hover:bg-transparent peer-checked:text-white w-full`}
                      >
                        <Icon icon={service.icon} className="w-10 h-10 mx-auto mb-3" />
                        <span className="block text-sm">{service.label}</span>
                      </label>
                      <h6 className="select-none text-gray-600 text-xs">{service.description}</h6>
                    </div>
                  ))}
                </div>

                <div className="flex mt-8">
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!Object.values(formData.services).includes(true)}
                    className="inline-block px-8 py-3 mb-0 ml-auto font-bold text-right text-white uppercase align-middle transition-all border-0 rounded-full cursor-pointer hover:scale-105 bg-gradient-to-r from-[#f24c74] to-[#f67773] hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Suivant
                  </button>
                </div>
              </div>

              {/* Étape 2: Informations personnelles */}
              <div
                className={`absolute top-0 left-0 flex flex-col w-full h-auto min-w-0 p-6 bg-white border-0 rounded-2xl shadow-lg ${
                  currentStep === 2 ? "visible opacity-100 z-10" : "invisible h-0 opacity-0 z-0"
                }`}
              >
                <div className="flex flex-wrap -mx-3 text-center">
                  <div className="w-10/12 max-w-full px-3 mx-auto">
                    <h5 className="font-normal text-lg mb-2">Informations personnelles</h5>
                    <p className="text-gray-600">Renseignez vos informations telles qu'elles apparaissent sur votre passeport</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  {[
                    { id: "nomComplet", label: "Nom complet*", placeholder: "Conforme au passeport", type: "text" },
                    { id: "prenom", label: "Prénom(s)*", placeholder: "Prénom(s)", type: "text" },
                    { id: "numeroPasseport", label: "Numéro de passeport*", placeholder: "N° passeport", type: "text" },
                    { id: "dateNaissance", label: "Date de naissance*", type: "date" },
                    { id: "nationalite", label: "Nationalité*", placeholder: "Votre nationalité", type: "text" },
                    { id: "telephoneWhatsApp", label: "Téléphone WhatsApp*", placeholder: "+221 XX XXX XX XX", type: "tel" }
                  ].map((field) => (
                    <div key={field.id}>
                      <label className="mb-2 ml-1 font-bold text-xs text-gray-700">{field.label}</label>
                      <input
                        type={field.type}
                        value={formData[field.id as keyof typeof formData] as string}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  ))}
                  
                  <div className="md:col-span-2">
                    <label className="mb-2 ml-1 font-bold text-xs text-gray-700">Adresse email*</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="votre@email.com"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div className="flex mt-8">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="inline-block px-6 py-3 mb-0 font-bold text-right uppercase align-middle transition-all border-0 rounded-full cursor-pointer hover:scale-105 bg-gray-200 text-gray-800 hover:bg-gray-300"
                  >
                    Précédent
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-block px-8 py-3 mb-0 ml-auto font-bold text-right text-white uppercase align-middle transition-all border-0 rounded-full cursor-pointer hover:scale-105 bg-gradient-to-r from-[#f24c74] to-[#f67773] hover:bg-pink-700"
                  >
                    Suivant
                  </button>
                </div>
              </div>

              {/* Étape 3: Détails du voyage */}
              <div
                className={`absolute top-0 left-0 flex flex-col w-full h-auto min-w-0 p-6 bg-white border-0 rounded-2xl shadow-lg ${
                  currentStep === 3 ? "visible opacity-100 z-10" : "invisible h-0 opacity-0 z-0"
                }`}
              >
                <div className="flex flex-wrap -mx-3 text-center">
                  <div className="w-10/12 max-w-full px-3 mx-auto">
                    <h5 className="font-normal text-lg mb-2">Détails du voyage</h5>
                    <p className="text-gray-600">Renseignez les informations concernant votre voyage</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  {[
                    { id: "paysDestination", label: "Pays de destination*", placeholder: "Pays de destination", type: "text" },
                    { id: "villeDestination", label: "Ville(s) de destination*", placeholder: "Villes visitées", type: "text" },
                    { id: "dateDepart", label: "Date de départ*", type: "date" },
                    { id: "dateRetour", label: "Date de retour*", type: "date" }
                  ].map((field) => (
                    <div key={field.id}>
                      <label className="mb-2 ml-1 font-bold text-xs text-gray-700">{field.label}</label>
                      <input
                        type={field.type}
                        value={formData[field.id as keyof typeof formData] as string}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  ))}

                  <div className="md:col-span-2">
                    <label className="mb-2 ml-1 font-bold text-xs text-gray-700">Motif du voyage*</label>
                    <select
                      value={formData.motifVoyage}
                      onChange={(e) => handleInputChange("motifVoyage", e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Sélectionnez un motif</option>
                      <option value="tourisme">Tourisme</option>
                      <option value="affaires">Affaires</option>
                      <option value="etudes">Études</option>
                      <option value="visite-familiale">Visite familiale</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  {formData.motifVoyage === "autre" && (
                    <div className="md:col-span-2">
                      <label className="mb-2 ml-1 font-bold text-xs text-gray-700">Précisez le motif*</label>
                      <input
                        type="text"
                        value={formData.motifAutre}
                        onChange={(e) => handleInputChange("motifAutre", e.target.value)}
                        placeholder="Précisez le motif de votre voyage"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  )}

                  {formData.services.hotel && (
                    <>
                      <div className="md:col-span-2 mt-6 pt-6 border-t border-gray-200">
                        <h6 className="font-bold text-sm text-gray-700 mb-4">Détails de l'hébergement</h6>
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
                            { value: "haut-de-gamme", label: "Haut de gamme" }
                          ]
                        },
                        { 
                          id: "nombrePersonnes", 
                          label: "Nombre de personnes*", 
                          type: "number",
                          placeholder: "Nombre",
                          required: true
                        },
                        { 
                          id: "typeChambre", 
                          label: "Type de chambre", 
                          type: "select",
                          options: [
                            { value: "", label: "Sélectionnez" },
                            { value: "single", label: "Single" },
                            { value: "double", label: "Double" },
                            { value: "twin", label: "Twin" }
                          ]
                        }
                      ].map((field) => (
                        <div key={field.id}>
                          <label className="mb-2 ml-1 font-bold text-xs text-gray-700">{field.label}</label>
                          {field.type === "select" ? (
                            <select
                              value={formData[field.id as keyof typeof formData] as string}
                              onChange={(e) => handleInputChange(field.id, e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              required={field.required}
                            >
                              {field.options?.map(option => (
                                <option key={option.value} value={option.value}>{option.label}</option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type={field.type}
                              value={formData[field.id as keyof typeof formData] as string}
                              onChange={(e) => handleInputChange(field.id, e.target.value)}
                              placeholder={field.placeholder}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              required={field.required}
                            />
                          )}
                        </div>
                      ))}

                      <div className="md:col-span-2">
                        <label className="mb-2 ml-1 font-bold text-xs text-gray-700">Précisions</label>
                        <textarea
                          value={formData.precisionsHotel}
                          onChange={(e) => handleInputChange("precisionsHotel", e.target.value)}
                          placeholder="Régime alimentaire, accessibilité, etc."
                          rows={3}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </>
                  )}
                </div>

                <div className="flex mt-8">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="inline-block px-6 py-3 mb-0 font-bold text-right uppercase align-middle transition-all border-0 rounded-full cursor-pointer hover:scale-105 bg-gray-200 text-gray-800 hover:bg-gray-300"
                  >
                    Précédent
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-block px-8 py-3 mb-0 ml-auto font-bold text-right text-white uppercase align-middle transition-all border-0 rounded-full cursor-pointer hover:scale-105 bg-gradient-to-r from-[#f24c74] to-[#f67773] hover:bg-pink-700"
                  >
                    Suivant
                  </button>
                </div>
              </div>

              {/* Étape 4: Résumé */}
              <div
                className={`absolute top-0 left-0 flex flex-col w-full h-auto min-w-0 p-6 bg-white border-0 rounded-2xl shadow-lg ${
                  currentStep === 4 ? "visible opacity-100 z-10" : "invisible h-0 opacity-0 z-0"
                }`}
              >
                <div className="flex flex-wrap -mx-3 text-center">
                  <div className="w-10/12 max-w-full px-3 mx-auto">
                    <h5 className="font-normal text-lg mb-2">Résumé de votre demande</h5>
                    <p className="text-gray-600">Vérifiez les informations avant de soumettre votre demande</p>
                  </div>
                </div>

                <div className="mt-6 text-left space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h6 className="font-bold mb-3 text-gray-700">Services demandés:</h6>
                    <ul className="list-disc list-inside text-sm text-gray-600">
                      {formData.services.billet && <li>Attestation de réservation de billet d'avion</li>}
                      {formData.services.hotel && <li>Attestation de réservation d'hôtel</li>}
                      {formData.services.assurance && <li>Assurance voyage</li>}
                    </ul>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h6 className="font-bold mb-3 text-gray-700">Informations personnelles:</h6>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p><strong>Nom:</strong> {formData.nomComplet}</p>
                      <p><strong>Prénom:</strong> {formData.prenom}</p>
                      <p><strong>Passeport:</strong> {formData.numeroPasseport}</p>
                      <p><strong>Date de naissance:</strong> {formData.dateNaissance}</p>
                      <p><strong>Nationalité:</strong> {formData.nationalite}</p>
                      <p><strong>Téléphone:</strong> {formData.telephoneWhatsApp}</p>
                      <p><strong>Email:</strong> {formData.email}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h6 className="font-bold mb-3 text-gray-700">Détails du voyage:</h6>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p><strong>Destination:</strong> {formData.paysDestination} - {formData.villeDestination}</p>
                      <p><strong>Dates:</strong> Du {formData.dateDepart} au {formData.dateRetour}</p>
                      <p><strong>Motif:</strong> {formData.motifVoyage}{formData.motifAutre && ` - ${formData.motifAutre}`}</p>
                      
                      {formData.services.hotel && (
                        <>
                          <p><strong>Hôtel:</strong> {formData.categorieHotel} - {formData.typeChambre}</p>
                          <p><strong>Personnes:</strong> {formData.nombrePersonnes}</p>
                          {formData.precisionsHotel && <p><strong>Précisions:</strong> {formData.precisionsHotel}</p>}
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex mt-8">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="inline-block px-6 py-3 mb-0 font-bold text-right uppercase align-middle transition-all border-0 rounded-full cursor-pointer hover:scale-105 bg-gray-200 text-gray-800 hover:bg-gray-300"
                  >
                    Précédent
                  </button>
                  <button
                    type="button"
                    onClick={submitForm}
                    className="inline-block px-8 py-3 mb-0 ml-auto font-bold text-right text-white uppercase align-middle transition-all border-0 rounded-full cursor-pointer hover:scale-105 bg-gradient-to-r from-[#f24c74] to-[#f67773] hover:bg-pink-700"
                  >
                    Soumettre la demande
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}