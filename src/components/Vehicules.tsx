import React from 'react';
import { Star, Users, Briefcase, Zap, Shield } from 'lucide-react';

// Type pour un véhicule
interface Vehicle {
  id: number;
  name: string;
  category: string;
  type: string;
  image: string;
  price: number;
  currency: string;
  seats: number;
  luggage: number;
  transmission: string;
  fuel: string;
  rating: number;
  reviews: number;
  features: string[];
  pricePerDay: boolean;
}

const vehicles: Vehicle[] = [
  {
    id: 1,
    name: 'Berline',
    category: 'ECONOMY',
    type: 'Berline',
    image: '/assets/images/berline.png',
    price: 776.0,
    currency: 'TL',
    seats: 5,
    luggage: 2,
    transmission: 'Manuel',
    fuel: 'Essence',
    rating: 4.5,
    reviews: 234,
    features: ['A/C', 'Bluetooth', 'USB'],
    pricePerDay: true,
  },
  {
    id: 2,
    name: 'Mini Van',
    category: 'COMPACT',
    type: 'Berline',
    image: '/assets/images/van.png',
    price: 950.0,
    currency: 'TL',
    seats: 5,
    luggage: 3,
    transmission: 'Automatique',
    fuel: 'Diesel',
    rating: 4.7,
    reviews: 189,
    features: ['A/C', 'GPS', 'Bluetooth'],
    pricePerDay: true,
  },
  {
    id: 3,
    name: 'SUV',
    category: 'VAN',
    type: 'Van / Minivan',
    image: '/assets/images/suv.png',
    price: 1450.0,
    currency: 'TL',
    seats: 9,
    luggage: 5,
    transmission: 'Manuel',
    fuel: 'Diesel',
    rating: 4.6,
    reviews: 156,
    features: ['A/C', 'Espace XL', 'USB'],
    pricePerDay: true,
  },
  {
    id: 4,
    name: 'Mini Bus',
    category: 'SUV PREMIUM',
    type: 'SUV',
    image: '/assets/images/mini_bus.png',
    price: 1850.0,
    currency: 'TL',
    seats: 5,
    luggage: 4,
    transmission: 'Automatique',
    fuel: 'Essence',
    rating: 4.9,
    reviews: 312,
    features: ['A/C', 'GPS', 'Cuir', 'Toit ouvrant'],
    pricePerDay: true,
  },
];

// Props pour VehicleCard
interface VehicleCardProps {
  vehicle: Vehicle;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-pink-100">
      {/* Badge Catégorie */}
      <div className="relative">
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-gradient-to-r from-[#ffffffab] to-[#ffffffc2] text-black px-3 py-1 rounded-full text-xs font-semibold">
            {vehicle.rating} <Star className="inline w-4 h-4" />
          </span>
        </div>
        {/* Image du véhicule */}
        <div className="h-48 bg-gradient-to-r from-[#f24c737c] to-[#f677737c] relative overflow-hidden">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Contenu de la carte */}
      <div className="p-5">
        {/* Nom et type */}
        <div className="mb-3">
          <h3 className="text-xl font-bold text-gray-800">{vehicle.name}</h3>
        </div>

        {/* Caractéristiques */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="w-4 h-4 text-pink-400" />
            <span className="text-sm">{vehicle.seats} places</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Briefcase className="w-4 h-4 text-pink-400" />
            <span className="text-sm">{vehicle.luggage} bagages</span>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-pink-100 pt-4">
          {/* Prix et bouton */}
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">À partir de</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-black">
                  {vehicle.price.toFixed(0)}
                </span>
                <span className="text-sm text-gray-600">{vehicle.currency}</span>
              </div>
            </div>

            <button className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-semibold py-2.5 px-6 rounded-full transition-colors duration-200 shadow-md hover:shadow-lg">
              Réserver
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Vehicule() {
  return (
    <section id="vehicules" className="bg-white py-10 px-4 ">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-12 ">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Nos Véhicules Disponibles
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre flotte de véhicules soigneusement sélectionnés pour
            répondre à tous vos besoins de déplacement
          </p>
        </div>

        {/* Grille de véhicules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl mt-12 mx-auto">
          {[
            {
              icon: Zap,
              label: 'Réservation',
              value: 'Instantanée',
              color: 'from-yellow-400 to-orange-500',
            },
            {
              icon: Shield,
              label: 'Sécurité',
              value: '100% Assurée',
              color: 'from-green-400 to-blue-500',
            },
            {
              icon: Star,
              label: 'Satisfaction',
              value: '98% Client',
              color: 'from-pink-400 to-purple-500',
            },
          ].map((stat, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div
                className={`inline-flex p-3 rounded-full bg-gradient-to-r ${stat.color} mb-3 group-hover:scale-110 transition-transform duration-300`}
              >
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div
                className={`text-lg font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
              >
                {stat.value}
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
