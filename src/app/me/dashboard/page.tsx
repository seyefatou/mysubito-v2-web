"use client";

import { useAuth } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Icon } from "@iconify/react";
import {
  Calendar,
  MapPin,
  Clock,
  Star,
  LogOut,
  User,
  Car,
  CreditCard,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const { user, logout } = useAuth();

  const recentBookings = [
    {
      id: "1",
      type: "Transfert Aéroport",
      from: "Dakar",
      to: "AIBD (Aéroport Blaise Diagne)",
      date: "15 janvier 2026",
      time: "14:30",
      status: "confirmé",
      price: "25 000 XOF",
    },
    {
      id: "2",
      type: "Inter-Villes",
      from: "Dakar",
      to: "Saint-Louis",
      date: "20 janvier 2026",
      time: "08:00",
      status: "en attente",
      price: "15 000 XOF",
    },
  ];

  const stats = [
    {
      title: "Réservations",
      value: "12",
      icon: Calendar,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Trajets effectués",
      value: "8",
      icon: Car,
      color: "from-green-500 to-green-600",
    },
    {
      title: "Note moyenne",
      value: "4.8",
      icon: Star,
      color: "from-yellow-500 to-yellow-600",
    },
    {
      title: "Économies",
      value: "45 000 XOF",
      icon: CreditCard,
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-[#f24c74] to-[#f67773] rounded-lg flex items-center justify-center">
                <Icon icon="mdi:car" className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-800">Mysubito</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-[#f24c74] to-[#f67773] rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {user?.firstName?.charAt(0)}
                    {user?.lastName?.charAt(0)}
                  </span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-semibold text-gray-800">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
              </div>

              <button
                onClick={logout}
                className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-[#f24c74] transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:block">Déconnexion</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Bonjour, {user?.firstName} ! 👋
          </h2>
          <p className="text-gray-600">
            Voici un aperçu de vos activités récentes
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-800">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            href="/"
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-100"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-[#f24c74] to-[#f67773] rounded-lg flex items-center justify-center">
                <Car className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">
                  Nouvelle réservation
                </h3>
                <p className="text-sm text-gray-600">Réserver un trajet</p>
              </div>
            </div>
          </Link>

          <Link
            href="/profile"
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-100"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Mon profil</h3>
                <p className="text-sm text-gray-600">Gérer mes informations</p>
              </div>
            </div>
          </Link>

          <Link
            href="/support"
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-100"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Support</h3>
                <p className="text-sm text-gray-600">
                  Contacter l&apos;assistance
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800">
              Réservations récentes
            </h3>
          </div>

          <div className="divide-y divide-gray-100">
            {recentBookings.map((booking) => (
              <div key={booking.id} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#f24c74] to-[#f67773] rounded-lg flex items-center justify-center">
                      <Car className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {booking.type}
                      </h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>
                            {booking.from} → {booking.to}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{booking.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{booking.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold text-gray-800">
                      {booking.price}
                    </p>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        booking.status === "confirmé"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 border-t border-gray-100">
            <Link
              href="/bookings"
              className="text-[#f24c74] hover:text-[#e03e5c] font-medium text-sm"
            >
              Voir toutes mes réservations →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
