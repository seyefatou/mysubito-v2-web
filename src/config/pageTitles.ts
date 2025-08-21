// Configuration des titres de pages
// Pour ajouter une nouvelle page, ajoutez simplement l'entrée correspondante
export const PAGE_TITLES: Record<string, string> = {
  "/admin/dashboard": "Tableau de Bord",
  "/admin/admins": "Administrateurs",
  "/admin/audit-logs": "Logs d'Audit",
  "/admin/profile": "Profil",
  "/admin/login": "Connexion",
  "/admin/register": "Inscription",
  "/admin/forgot-password": "Mot de passe oublié",
  "/admin/reset-password": "Réinitialiser le mot de passe",
  "/admin/bookings": "Réservations",
};

export function getPageTitle(pathname: string): string {
  // Vérifier d'abord les correspondances exactes
  if (PAGE_TITLES[pathname]) {
    return PAGE_TITLES[pathname];
  }

  // Gérer les routes dynamiques pour les détails d'administrateur
  if (
    pathname.startsWith("/admin/admins/") &&
    pathname !== "/admin/admins/create"
  ) {
    return "Détails de l'Administrateur";
  }

  // Correspondances partielles pour les autres routes
  for (const [route, title] of Object.entries(PAGE_TITLES)) {
    if (pathname.startsWith(route)) {
      return title;
    }
  }

  // Titre par défaut
  return "Administration";
}

// Fonction pour ajouter un nouveau titre de page
export function addPageTitle(route: string, title: string): void {
  PAGE_TITLES[route] = title;
}

// Fonction pour obtenir tous les titres de pages
export function getAllPageTitles(): Record<string, string> {
  return { ...PAGE_TITLES };
}
