"use client";

import { Zap, Shield, Star } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      icon: Zap,
      label: "Réservation",
      value: "Instantanée",
      color: "from-yellow-400 to-orange-500",
    },
    {
      icon: Shield,
      label: "Sécurité",
      value: "100% Assurée",
      color: "from-green-400 to-blue-500",
    },
    {
      icon: Star,
      label: "Satisfaction",
      value: "98% Client",
      color: "from-pink-400 to-purple-500",
    },
  ];

  return (
    <div className="flex justify-center">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl mb-16 mt-16">
        {stats.map((stat, index) => (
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
  );
}
