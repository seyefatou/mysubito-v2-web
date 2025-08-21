# 📝 Pages de Modification des Réservations

Ce document décrit l'architecture et l'implémentation des pages de modification des réservations pour tous les types de services.

## 🏗️ Architecture Générale

### Structure des Dossiers

```
src/app/admin/(authorize)/bookings/
├── airport/[id]/
│   ├── page.tsx          # Page de détail des navettes aéroport
│   └── edit/
│       └── page.tsx      # Page de modification des navettes aéroport
├── inter-city/[id]/
│   ├── page.tsx          # Page de détail des réservations inter-villes
│   └── edit/
│       └── page.tsx      # Page de modification des réservations inter-villes
├── rental/[id]/
│   ├── page.tsx          # Page de détail des locations de véhicules
│   └── edit/
│       └── page.tsx      # Page de modification des locations de véhicules
└── page.tsx               # Page principale de liste des réservations
```

## 🔧 Services API

### 1. Service Navettes Aéroport (`airportShuttleService.ts`)

- **Interface**: `AirportShuttleDetail`, `AirportShuttleUpdateData`
- **Fonctions**: `fetchAirportShuttleDetail`, `updateAirportShuttle`
- **Endpoint**: `/bookings/airport-shuttle/{id}`

### 2. Service Inter-Villes (`interCityService.ts`)

- **Interface**: `InterCityDetail`, `InterCityUpdateData`
- **Fonctions**: `fetchInterCityDetail`, `updateInterCity`
- **Endpoint**: `/bookings/inter-city/{id}`

### 3. Service Location (`rentalService.ts`)

- **Interface**: `RentalDetail`, `RentalUpdateData`
- **Fonctions**: `fetchRentalDetail`, `updateRental`
- **Endpoint**: `/bookings/rental/{id}`

## 🧭 Système de Navigation

### Configuration Centralisée (`bookingEditRoutes.ts`)

```typescript
export const BOOKING_EDIT_ROUTES = {
  airport: {
    detail: (id) => `/admin/bookings/airport/${id}`,
    edit: (id) => `/admin/bookings/airport/${id}/edit`,
  },
  interCity: {
    detail: (id) => `/admin/bookings/inter-city/${id}`,
    edit: (id) => `/admin/bookings/inter-city/${id}/edit`,
  },
  rental: {
    detail: (id) => `/admin/bookings/rental/${id}`,
    edit: (id) => `/admin/bookings/rental/${id}/edit`,
  },
};
```

### Fonctions Utilitaires

- `getEditUrl(bookingType, id)`: Génère l'URL de modification
- `getDetailUrl(bookingType, id)`: Génère l'URL de détail
- `getBookingTypeFromServiceType(serviceType)`: Détermine le type de réservation

## 🎯 Composants Réutilisables

### 1. `EditBookingButton`

- **Props**: `bookingId`, `serviceType`, `variant`, `size`, `children`
- **Fonctionnalité**: Bouton de modification avec navigation automatique
- **Utilisation**: Dans les pages de détail pour rediriger vers l'édition

### 2. `BookingRowActions`

- **Props**: `bookingId`, `serviceType`, `variant`, `size`, `showView`, `showEdit`
- **Fonctionnalité**: Actions de ligne (Voir/Modifier) avec navigation automatique
- **Utilisation**: Dans les tableaux de réservations

## 📱 Pages de Modification

### 1. Page Navettes Aéroport (`/airport/[id]/edit`)

- **Fonctionnalités**:
  - ✅ Chargement des données existantes
  - ✅ Sélection des villes (départ/arrivée)
  - ✅ Affichage des véhicules disponibles en cartes
  - ✅ Calcul automatique du prix total
  - ✅ Mise à jour via API
  - ✅ Validation des champs requis

- **Logique de Prix**:
  - Prix de base selon le type de service (aller simple/aller-retour)
  - Suppléments pour adresse supplémentaire
  - Suppléments pour sièges bébé
  - Suppléments pour animaux de compagnie

### 2. Page Inter-Villes (`/inter-city/[id]/edit`)

- **Fonctionnalités**:
  - ✅ Chargement des données existantes
  - ✅ Sélection des villes (départ/arrivée)
  - ✅ Affichage des véhicules disponibles en cartes
  - ✅ Calcul automatique du prix total
  - ✅ Mise à jour via API
  - ✅ Validation des champs requis

- **Logique de Prix**:
  - Prix de base selon le type de service (aller simple/aller-retour)
  - Suppléments pour adresse supplémentaire
  - Suppléments pour sièges bébé
  - Suppléments pour animaux de compagnie

### 3. Page Location (`/rental/[id]/edit`)

- **Fonctionnalités**:
  - ✅ Chargement des données existantes
  - ✅ Sélection du véhicule
  - ✅ Configuration des dates et heures
  - ✅ Calcul automatique du prix total
  - ✅ Mise à jour via API
  - ✅ Validation des champs requis

- **Logique de Prix**:
  - Prix journalier × nombre de jours
  - Suppléments pour assurance
  - Suppléments pour carburant
  - Caution

## 🔄 Flux de Données

### 1. Chargement des Données

```typescript
useEffect(() => {
  // Charger les détails de la réservation
  const response = await fetchServiceDetail(bookingId);

  if (response.success && response.data) {
    // Remplir le formulaire avec les données existantes
    setFormData({...});
    setVilleDepartId(data.villeDepartId);
    setVilleArriveeId(data.villeArriveeId);
    setTrajetId(data.trajetId);
  }
}, [bookingId]);
```

### 2. Mise à Jour des Données

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  // Validation des champs
  if (!validateForm()) return;

  // Préparation des données
  const updateData = {
    ...formData,
    trajetId: selectedTrajetId,
  };

  // Appel API
  const response = await updateService(bookingId, updateData);

  if (response.success) {
    toast.success("Réservation mise à jour");
    router.push(getDetailUrl(bookingType, bookingId));
  }
};
```

## 🎨 Interface Utilisateur

### Design des Cartes de Véhicules

- **Sélection visuelle** avec bordure bleue et fond bleu clair
- **Indicateur de sélection** avec icône de validation
- **Informations complètes** du véhicule (modèle, catégorie, statut)
- **Prix et suppléments** clairement affichés
- **Bouton de sélection** avec état visuel

### Responsive Design

- **Grille adaptative** selon la taille d'écran
- **Colonnes multiples** sur desktop, colonne unique sur mobile
- **Espacement cohérent** entre les éléments

## 🧪 Tests et Démonstration

### Composant `BookingActionsDemo`

- **Test des composants** de navigation
- **Vérification des routes** générées
- **Simulation** de différents types de réservations

### Page de Test `/test-api`

- **Test direct** des services API
- **Validation** des réponses
- **Débogage** des erreurs

## 🚀 Déploiement et Utilisation

### 1. Navigation Automatique

- Les boutons "Modifier" redirigent automatiquement vers la bonne page
- La logique de routage est centralisée et maintenue

### 2. Gestion des Erreurs

- **Validation côté client** avant envoi à l'API
- **Messages d'erreur** clairs et informatifs
- **Fallback** en cas d'échec de l'API

### 3. Performance

- **Chargement différé** des données
- **Mise en cache** des villes et trajets
- **Optimisation** des re-renders React

## 📋 Checklist de Validation

### ✅ Fonctionnalités Implémentées

- [x] Services API pour tous les types de réservations
- [x] Pages de modification complètes
- [x] Navigation automatique et centralisée
- [x] Composants réutilisables
- [x] Validation des formulaires
- [x] Gestion des erreurs
- [x] Interface utilisateur cohérente
- [x] Documentation complète

### 🔄 Fonctionnalités en Cours

- [ ] Tests unitaires et d'intégration
- [ ] Optimisation des performances
- [ ] Gestion avancée des erreurs
- [ ] Historique des modifications

### 🎯 Prochaines Étapes

- [ ] Implémentation des tests automatisés
- [ ] Ajout de fonctionnalités avancées
- [ ] Optimisation de l'expérience utilisateur
- [ ] Monitoring et analytics
