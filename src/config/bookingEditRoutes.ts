// Configuration des routes de modification des réservations
export const BOOKING_EDIT_ROUTES = {
  airport: {
    path: "/admin/bookings/airport",
    editPath: "/admin/bookings/airport",
    label: "Navette Aéroport",
  },
  interCity: {
    path: "/admin/bookings/inter-city",
    editPath: "/admin/bookings/inter-city",
    label: "Inter-Villes",
  },
  rental: {
    path: "/admin/bookings/rental",
    editPath: "/admin/bookings/rental",
    label: "Location de Véhicule",
  },
} as const;

// Fonction utilitaire pour générer l'URL de modification
export function getEditUrl(
  type: keyof typeof BOOKING_EDIT_ROUTES,
  id: string
): string {
  const route = BOOKING_EDIT_ROUTES[type];
  return `${route.editPath}/${id}/edit`;
}

// Fonction utilitaire pour générer l'URL de retour
export function getDetailUrl(
  type: keyof typeof BOOKING_EDIT_ROUTES,
  id: string
): string {
  const route = BOOKING_EDIT_ROUTES[type];
  return `${route.path}/${id}`;
}
