# Service Dashboard Administrateur

## 📋 Vue d'ensemble

Le service dashboard administrateur (`src/lib/dashboardService.ts`) fournit une interface complète pour récupérer et gérer les données du tableau de bord administrateur depuis l'API backend.

## 🚀 Fonctionnalités

### Statistiques du Dashboard

- **Total des réservations** et répartition par statut
- **Chiffre d'affaires** avec indicateurs de croissance
- **Nombre de chauffeurs, clients et entreprises**
- **Réservations du jour** et en attente

### Activités Récentes

- **Création de réservations**
- **Confirmations et assignations de chauffeurs**
- **Paiements reçus**
- **Services terminés**

### Aperçu des Services

- **Navette aéroport** : statistiques détaillées
- **Inter-villes** : métriques de performance
- **Location** : données d'utilisation

### Indicateurs de Performance

- **Taux de satisfaction client**
- **Temps de réponse moyen**
- **Taux de ponctualité**
- **Taux de complétion des services**

### Formatage des Prix avec Suffixes

- **Montants < 1000** : Format standard (ex: 500 F CFA)
- **Montants ≥ 1000** : Suffixe "k" (ex: 1.5k FCFA)
- **Montants ≥ 1M** : Suffixe "M" (ex: 2.5M FCFA)
- **Montants ≥ 1G** : Suffixe "G" (ex: 1.0G FCFA)

## 🔌 Endpoints API Requis

### 1. Dashboard Principal

```http
GET /statistics/dashboard
```

**Paramètres de requête :**

- `startDate` : Date de début (optionnel)
- `endDate` : Date de fin (optionnel)
- `serviceType` : Type de service (optionnel)
- `status` : Statut des réservations (optionnel)

**Réponse attendue :**

```json
{
  "success": true,
  "status": 200,
  "message": "Données récupérées avec succès",
  "data": {
    "stats": {
      "totalBookings": 1247,
      "pendingBookings": 23,
      "confirmedBookings": 89,
      "completedBookings": 1135,
      "totalRevenue": 45678900,
      "todayBookings": 12,
      "totalDrivers": 45,
      "totalClients": 892,
      "totalCompanies": 23,
      "monthlyGrowth": 12,
      "revenueGrowth": 8
    },
    "recentActivities": [...],
    "serviceTypeOverview": [...],
    "performanceMetrics": {...},
    "topDrivers": [...],
    "topClients": [...]
  }
}
```

### 2. Statistiques Seules

```http
GET /statistics/dashboard
```

### 3. Activités Récentes

```http
GET /admin/dashboard/activities?limit=10
```

### 4. Aperçu des Services

```http
GET /admin/dashboard/service-overview
```

### 5. Métriques de Performance

```http
GET /admin/dashboard/performance
```

### 6. Meilleurs Chauffeurs

```http
GET /admin/dashboard/top-drivers?limit=5
```

### 7. Meilleurs Clients

```http
GET /admin/dashboard/top-clients?limit=5
```

## 📱 Utilisation dans le Composant

### Import du Service

```typescript
import {
  getDashboardStats,
  getRecentActivities,
  type DashboardStats,
  type RecentActivity,
} from "@/lib/dashboardService";

// Pour le formatage des prix avec suffixes (k, M, G)
import { formatPriceWithSuffix } from "@/lib/formatPrice";

// Exemples d'utilisation :
// formatPriceWithSuffix(10120) → "10.1k FCFA"
// formatPriceWithSuffix(1500000) → "1.5M FCFA"
// formatPriceWithSuffix(2500000000) → "2.5G FCFA"
```

### Chargement des Données

```typescript
useEffect(() => {
  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Récupérer toutes les données en parallèle
      const [statsResponse, activitiesResponse] = await Promise.all([
        getDashboardStats(),
        getRecentActivities(5),
      ]);

      if (statsResponse.status === 200) {
        console.log("🔍 Données des statistiques : ", statsResponse.data);
        setStats(statsResponse.data);
      } else {
        console.warn(
          "Statut de réponse inattendu, utilisation des données par défaut"
        );
        // Utiliser des données par défaut
      }
    } catch (error) {
      console.error("Erreur lors du chargement du dashboard:", error);
      toast.error("Erreur lors du chargement des données");
    } finally {
      setLoading(false);
    }
  };

  loadDashboardData();
}, []);
```

## 🛡️ Gestion des Erreurs

### Fallback en Cas d'Échec

Le service inclut une gestion robuste des erreurs avec des données par défaut :

```typescript
// En cas d'erreur, utiliser des données par défaut
setStats({
  totalBookings: 0,
  pendingBookings: 0,
  confirmedBookings: 0,
  completedBookings: 0,
  totalRevenue: 0,
  todayBookings: 0,
  totalDrivers: 0,
  totalClients: 0,
  totalCompanies: 0,
  monthlyGrowth: 0,
  revenueGrowth: 0,
});
setRecentActivities([]);
```

### Types d'Erreurs Gérées

- **Erreurs de réseau** : Timeout, connexion perdue
- **Erreurs HTTP** : 4xx, 5xx
- **Erreurs d'authentification** : Token expiré, non autorisé
- **Erreurs de données** : Format invalide, données manquantes

## 🔐 Authentification

Tous les endpoints nécessitent une authentification via token Bearer :

```typescript
const token = apiService.getAuthToken();
const headers: Record<string, string> = {
  "Content-Type": "application/json",
};

if (token) {
  headers["Authorization"] = `Bearer ${token}`;
}
```

## 📊 Types TypeScript

### DashboardStats

```typescript
interface DashboardStats {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  totalRevenue: number;
  todayBookings: number;
  totalDrivers: number;
  totalClients: number;
  totalCompanies: number;
  monthlyGrowth: number;
  revenueGrowth: number;
}
```

### RecentActivity

```typescript
interface RecentActivity {
  id: number;
  type:
    | "booking_created"
    | "booking_confirmed"
    | "booking_completed"
    | "driver_assigned"
    | "payment_received"
    | "client_registered"
    | "driver_registered";
  message: string;
  timestamp: string;
  status: "success" | "warning" | "info" | "error";
  entityId?: number;
  entityType?: string;
}
```

## 🚀 Déploiement

### Variables d'Environnement

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3003/v1
```

### Production

```bash
NEXT_PUBLIC_API_URL=https://api.votre-domaine.com/v1
```

## 🔧 Développement

### Tests Locaux

```bash
# Démarrer le serveur de développement
npm run dev

# Tester le dashboard
http://localhost:3000/admin/dashboard
```

### Debugging

```typescript
// Activer les logs de debug
console.log("Réponse API:", response);
console.log("Données formatées:", formattedData);
```

## 📝 Notes d'Implémentation

1. **Performance** : Les appels API sont effectués en parallèle avec `Promise.all()`
2. **Cache** : Aucun cache n'est implémenté pour l'instant
3. **Refresh** : Les données sont rechargées à chaque montage du composant
4. **Responsive** : L'interface s'adapte automatiquement aux différentes tailles d'écran

## 🔮 Améliorations Futures

- [ ] **Cache intelligent** avec invalidation automatique
- [ ] **Mise à jour en temps réel** via WebSocket
- [ **Filtres avancés** par période et type de service
- [ ] **Export des données** en CSV/PDF
- [ ] **Graphiques interactifs** avec Chart.js ou D3.js
- [ ] **Notifications push** pour les événements importants
