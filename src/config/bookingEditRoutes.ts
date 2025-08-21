// Configuration centralisée des routes de modification des réservations

export const BOOKING_EDIT_ROUTES = {
  // Navettes aéroport
  airport: {
    detail: (id: string | number) => `/admin/bookings/airport/${id}`,
    edit: (id: string | number) => `/admin/bookings/airport/${id}/edit`,
  },
  // Réservations inter-villes
  interCity: {
    detail: (id: string | number) => `/admin/bookings/inter-city/${id}`,
    edit: (id: string | number) => `/admin/bookings/inter-city/${id}/edit`,
  },
  // Réservations de location
  rental: {
    detail: (id: string | number) => `/admin/bookings/rental/${id}`,
    edit: (id: string | number) => `/admin/bookings/rental/${id}/edit`,
  },
} as const;

export type BookingType = keyof typeof BOOKING_EDIT_ROUTES;

/**
 * Génère l'URL de modification pour un type de réservation donné
 */
export function getEditUrl(
  bookingType: BookingType,
  id: string | number
): string {
  return BOOKING_EDIT_ROUTES[bookingType].edit(id);
}

/**
 * Génère l'URL de détail pour un type de réservation donné
 */
export function getDetailUrl(
  bookingType: BookingType,
  id: string | number
): string {
  return BOOKING_EDIT_ROUTES[bookingType].detail(id);
}

/**
 * Détermine le type de réservation à partir du serviceType
 */
export function getBookingTypeFromServiceType(
  serviceType: string
): BookingType | null {
  switch (serviceType) {
    case "airport_to_city":
    case "city_to_airport":
    case "round_trip":
      return "airport";
    case "inter_city":
      return "interCity";
    case "rental":
      return "rental";
    default:
      return null;
  }
}

/**
 * Détermine le type de réservation à partir du serviceType
 */
export function getBookingServiceType(serviceType: string): BookingType | null {
  switch (serviceType) {
    case "airport_shuttle":
      return "airport";
    case "inter_city":
      return "interCity";
    case "rental":
      return "rental";
    default:
      return null;
  }
}
