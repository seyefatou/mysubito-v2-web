# Pages de Modification des Réservations

Ce document décrit l'architecture et l'utilisation des pages de modification des réservations dans l'application MySubito.

## Structure des Pages

### 1. Navette Aéroport

- **Route**: `/admin/bookings/airport/[id]/edit`
- **Fichier**: `src/app/admin/(authorize)/bookings/airport/[id]/edit/page.tsx`
- **Fonctionnalités**:
  - ✅ Modification des informations client
  - ✅ Modification des détails du voyage
  - ✅ Sélection des villes et trajets
  - ✅ Configuration des options aéroport (vol, bagages, etc.)
  - ✅ Gestion du paiement
  - ✅ **Mise à jour via API** (nouveau !)

### 2. Inter-Villes

- **Route**: `/admin/bookings/inter-city/[id]/edit`
- **Fichier**: `src/app/admin/(authorize)/bookings/inter-city/[id]/edit/page.tsx`
- **Fonctionnalités**:
  - ✅ Modification des informations client
  - ✅ Modification des détails du voyage
  - ✅ Sélection des villes et trajets
  - ✅ Configuration des options inter-villes
  - ✅ Gestion du paiement
  - 🔄 Mise à jour via API (en cours)

### 3. Location de Véhicule

- **Route**: `/admin/bookings/rental/[id]/edit`
- **Fichier**: `src/app/admin/(authorize)/bookings/rental/[id]/edit/page.tsx`
- **Fonctionnalités**:
  - ✅ Modification des informations client (avec permis de conduire)
  - ✅ Modification des détails de la location
  - ✅ Sélection du véhicule
  - ✅ Configuration des options supplémentaires
  - ✅ Gestion du paiement
  - 🔄 Mise à jour via API (en cours)

## Composants Réutilisables

### EditBookingButton

Bouton de modification qui redirige vers la page d'édition appropriée.

```tsx
import { EditBookingButton } from "@/components/EditBookingButton";

<EditBookingButton type="airport" id={bookingId} />;
```

### EditBookingHeader

En-tête de page avec navigation de retour.

```tsx
import { EditBookingHeader } from "@/components/EditBookingHeader";

<EditBookingHeader
  type="airport"
  id={bookingId}
  title="Modifier la Réservation"
  description="Modifiez les informations de la réservation"
/>;
```

### ClientInfoForm

Formulaire pour les informations client.

```tsx
import { ClientInfoForm } from "@/components/ClientInfoForm";

<ClientInfoForm
  formData={formData}
  onInputChange={handleInputChange}
  showLicense={false} // true pour les locations
/>;
```

### FormActions

Actions de formulaire (sauvegarder/annuler).

```tsx
import { FormActions } from "@/components/FormActions";

<FormActions
  onSubmit={handleSubmit}
  onCancel={handleCancel}
  submitting={submitting}
  submitText="Mettre à jour"
  cancelText="Annuler"
/>;
```

### BookingSummary

Résumé de la réservation avec calcul automatique du prix.

```tsx
import { BookingSummary } from "@/components/BookingSummary";

<BookingSummary
  items={[
    { label: "Client", value: formData.clientName },
    { label: "Date", value: formData.pickupDate },
    { label: "Prix", value: formData.totalPrice, isPrice: true },
  ]}
/>;
```

### BookingRowActions

Actions de ligne dans le tableau des réservations (voir et modifier).

```tsx
import { BookingRowActions } from "@/components/BookingRowActions";

<BookingRowActions
  booking={booking}
  onView={(route) => router.push(route)}
  onEdit={(route) => router.push(route)}
/>;
```

## Configuration des Routes

Les routes sont centralisées dans `src/config/bookingEditRoutes.ts` :

```tsx
import { getEditUrl, getDetailUrl } from "@/config/bookingEditRoutes";

// Générer l'URL de modification
const editUrl = getEditUrl("airport", bookingId);

// Générer l'URL de retour
const detailUrl = getDetailUrl("airport", bookingId);
```

## Navigation Intégrée

### 1. Depuis la Page Principale des Réservations

La page principale des réservations (`/admin/bookings`) inclut maintenant des boutons de modification dans chaque ligne du tableau :

- **Bouton Œil** : Redirige vers la page de détails
- **Bouton Crayon** : Redirige vers la page de modification

Les routes sont automatiquement déterminées selon le type de service :

- `airport_shuttle` → `/admin/bookings/airport/[id]/edit`
- `inter_city` → `/admin/bookings/inter-city/[id]/edit`
- `rental` → `/admin/bookings/rental/[id]/edit`

### 2. Depuis les Pages de Détails

Chaque page de détails inclut un bouton de modification qui redirige vers la page d'édition correspondante.

### 3. Navigation de Retour

Chaque page de modification inclut un bouton de retour qui ramène à la page de détails correspondante.

## API et Mise à Jour

### 1. Service de Mise à Jour

Le service `airportShuttleService` inclut maintenant une fonction de mise à jour :

```tsx
import { updateAirportShuttle } from "@/lib/airportShuttleService";

const response = await updateAirportShuttle(bookingId, updateData);
if (response.success) {
  // Mise à jour réussie
  toast.success("Réservation mise à jour avec succès");
} else {
  // Erreur lors de la mise à jour
  toast.error("Erreur lors de la mise à jour");
}
```

### 2. Structure des Données de Mise à Jour

```tsx
interface AirportShuttleUpdateData {
  // Informations client
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;

  // Informations de réservation
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  passengers: number;
  totalPrice: number;
  paymentMethod?: string;

  // Informations spécifiques aéroport
  flightNumber?: string;
  serviceType: string;
  adresseSupplement: number;
  siegeBebes: number;
  animalDeCompagnie: boolean;
  smallBags: number;
  largeBags: number;
  specialRequests?: string;

  // Informations de trajet
  trajetAeroportId?: number;
}
```

### 3. Endpoint API

L'endpoint de mise à jour est configuré pour appeler :

```
PUT ${process.env.NEXT_PUBLIC_API_URL}/bookings/airport-shuttle/${id}
```

## Utilisation

### 1. Dans une page de détails

```tsx
import { EditBookingButton } from "@/components/EditBookingButton";

export default function BookingDetailPage() {
  return (
    <div>
      {/* ... autres éléments ... */}
      <EditBookingButton type="airport" id={bookingId} />
    </div>
  );
}
```

### 2. Navigation depuis une page de modification

```tsx
import { EditBookingHeader } from "@/components/EditBookingHeader";

export default function EditBookingPage() {
  return (
    <div>
      <EditBookingHeader
        type="airport"
        id={bookingId}
        title="Modifier la Réservation"
        description="Modifiez les informations de la réservation"
      />
      {/* ... formulaire ... */}
    </div>
  );
}
```

### 3. Dans le tableau des réservations

```tsx
import { BookingRowActions } from "@/components/BookingRowActions";

export default function BookingsTable() {
  return (
    <table>
      {/* ... en-têtes ... */}
      <tbody>
        {bookings.map((booking) => (
          <tr key={booking.id}>
            {/* ... autres colonnes ... */}
            <td>
              <BookingRowActions
                booking={booking}
                onView={(route) => router.push(route)}
                onEdit={(route) => router.push(route)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

## Validation et Gestion d'Erreurs

Chaque page de modification inclut :

- Validation des champs obligatoires
- Gestion des erreurs de chargement
- Gestion des erreurs de soumission
- Messages de succès/erreur avec toast
- État de chargement pendant les opérations

## État de Développement

- ✅ Structure des pages créée
- ✅ Composants réutilisables implémentés
- ✅ Navigation entre pages configurée
- ✅ Intégration dans la page principale des réservations
- ✅ Boutons de modification fonctionnels
- ✅ **API de mise à jour implémentée pour navette aéroport**
- 🔄 API de mise à jour pour inter-villes (en cours)
- 🔄 API de mise à jour pour location (en cours)
- 🔄 Tests à ajouter

## Prochaines Étapes

1. ✅ **Implémenter la logique de mise à jour** dans les services ✅
2. **Étendre la mise à jour** aux autres types de réservations
3. **Ajouter la validation côté client** avancée
4. **Intégrer avec l'API** de mise à jour pour tous les types
5. **Ajouter des tests** unitaires
6. **Implémenter la gestion des erreurs** avancée
7. **Ajouter des confirmations** avant modification
8. **Implémenter l'historique** des modifications

## Composant de Démonstration

Un composant de démonstration est disponible pour tester les fonctionnalités :

```tsx
import { BookingActionsDemo } from "@/components/BookingActionsDemo";

// Utilisez ce composant pour tester les actions de réservation
<BookingActionsDemo />;
```

## Composant d'Affichage des Données

Un composant de démonstration des données API est disponible :

```tsx
import { DataDisplayDemo } from "@/components/DataDisplayDemo";

// Utilisez ce composant pour visualiser la structure des données
<DataDisplayDemo />;
```
