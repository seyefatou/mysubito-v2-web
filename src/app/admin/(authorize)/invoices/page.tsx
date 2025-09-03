"use client";

import React, { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import {
  fetchInvoices,
  type Invoice,
  type InvoiceFilters,
  updateInvoiceStatus,
  updateInvoicePaymentStatus,
  deleteInvoice,
} from "@/lib/invoiceService";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  Calendar,
  DollarSign,
  FileText,
  Eye,
  Trash2,
  Download,
  Send,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import { formatPrice } from "@/lib/formatPrice";
import { formatPriceSimple } from "@/lib/formatPriceSimple";

export default function InvoicesPage() {
  // État pour les données des factures
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    total: 0,
    paid: 0,
    pending: 0,
    overdue: 0,
    totalRevenue: 0,
    averageInvoice: 0,
  });

  // Filtres
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>("all");
  const [serviceTypeFilter, setServiceTypeFilter] = useState<string>("all");
  const [dateFromFilter, setDateFromFilter] = useState<string>("");
  const [dateToFilter, setDateToFilter] = useState<string>("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [paginationData, setPaginationData] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  // Actions
  const [updatingInvoice, setUpdatingInvoice] = useState<number | null>(null);

  // Fonction pour charger les factures
  const loadInvoices = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const filters: InvoiceFilters = {
        search: searchTerm,
        status: statusFilter === "all" ? undefined : statusFilter,
        paymentStatus:
          paymentStatusFilter === "all" ? undefined : paymentStatusFilter,
        serviceType:
          serviceTypeFilter === "all" ? undefined : serviceTypeFilter,
        dateFrom: dateFromFilter || undefined,
        dateTo: dateToFilter || undefined,
        page: currentPage,
        limit: itemsPerPage,
      };

      const response = await fetchInvoices(filters);

      if (response.success) {
        setInvoices(response.data.invoices);
        setStats(response.data.stats);
        setPaginationData(response.data.pagination);

        // Mettre à jour la page actuelle si nécessaire
        if (response.data.pagination.totalPages < currentPage) {
          setCurrentPage(response.data.pagination.totalPages);
        }
      } else {
        const errorMsg = "Erreur lors du chargement des factures";
        setError(errorMsg);
        toast.error(errorMsg);
      }
    } catch (err) {
      const errorMsg = "Erreur de connexion au serveur";
      setError(errorMsg);
      toast.error(errorMsg, {
        description: "Vérifiez votre connexion internet",
      });
      console.error("Erreur lors du chargement des factures:", err);
    } finally {
      setLoading(false);
    }
  }, [
    searchTerm,
    statusFilter,
    paymentStatusFilter,
    serviceTypeFilter,
    dateFromFilter,
    dateToFilter,
    currentPage,
    itemsPerPage,
  ]);

  // Charger les données au montage et lors des changements de filtres
  useEffect(() => {
    loadInvoices();
  }, [loadInvoices]);

  // Fonction pour changer de page
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Fonction pour aller à la première page
  const goToFirstPage = () => {
    setCurrentPage(1);
  };

  // Fonction pour aller à la dernière page
  const goToLastPage = () => {
    setCurrentPage(paginationData.totalPages);
  };

  // Fonction pour formater la date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR");
  };

  // Fonction pour obtenir la couleur du statut
  const getStatusColor = (status: string) => {
    switch (status) {
      case "sent":
        return "bg-blue-100 text-blue-800";
      case "paid":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "overdue":
        return "bg-red-100 text-red-800";
      case "cancelled":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Fonction pour obtenir la couleur du statut de paiement
  const getPaymentStatusColor = (paymentStatus: string) => {
    switch (paymentStatus) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "partial":
        return "bg-orange-100 text-orange-800";
      case "refunded":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Fonction pour mettre à jour le statut d'une facture
  const handleStatusChange = async (
    invoiceId: number,
    newStatus: Invoice["status"]
  ) => {
    try {
      setUpdatingInvoice(invoiceId);
      const success = await updateInvoiceStatus(invoiceId, newStatus);

      if (success) {
        setInvoices((prevInvoices) =>
          prevInvoices.map((invoice) =>
            invoice.id === invoiceId
              ? { ...invoice, status: newStatus }
              : invoice
          )
        );
        toast.success(`Statut de la facture mis à jour vers ${newStatus}`);
      } else {
        toast.error("Erreur lors de la mise à jour du statut");
      }
    } catch (error) {
      console.error("Erreur lors du changement de statut:", error);
      toast.error("Erreur lors de la mise à jour du statut");
    } finally {
      setUpdatingInvoice(null);
    }
  };

  // Fonction pour mettre à jour le statut de paiement
  const handlePaymentStatusChange = async (
    invoiceId: number,
    newPaymentStatus: Invoice["paymentStatus"]
  ) => {
    try {
      setUpdatingInvoice(invoiceId);
      const success = await updateInvoicePaymentStatus(
        invoiceId,
        newPaymentStatus
      );

      if (success) {
        setInvoices((prevInvoices) =>
          prevInvoices.map((invoice) =>
            invoice.id === invoiceId
              ? {
                  ...invoice,
                  paymentStatus: newPaymentStatus,
                  paidDate:
                    newPaymentStatus === "paid"
                      ? new Date().toISOString()
                      : invoice.paidDate,
                }
              : invoice
          )
        );
        toast.success(`Statut de paiement mis à jour vers ${newPaymentStatus}`);
      } else {
        toast.error("Erreur lors de la mise à jour du statut de paiement");
      }
    } catch (error) {
      console.error("Erreur lors du changement de statut de paiement:", error);
      toast.error("Erreur lors de la mise à jour du statut de paiement");
    } finally {
      setUpdatingInvoice(null);
    }
  };

  // Fonction pour supprimer une facture
  const handleDeleteInvoice = async (invoiceId: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette facture ?")) {
      return;
    }

    try {
      setUpdatingInvoice(invoiceId);
      const success = await deleteInvoice(invoiceId);

      if (success) {
        setInvoices((prevInvoices) =>
          prevInvoices.filter((invoice) => invoice.id !== invoiceId)
        );
        toast.success("Facture supprimée avec succès");
      } else {
        toast.error("Erreur lors de la suppression de la facture");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      toast.error("Erreur lors de la suppression de la facture");
    } finally {
      setUpdatingInvoice(null);
    }
  };

  // Fonction pour envoyer une facture
  const handleSendInvoice = async (invoice: Invoice) => {
    try {
      // Simuler l'envoi d'email
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const success = await updateInvoiceStatus(invoice.id, "sent");
      if (success) {
        setInvoices((prevInvoices) =>
          prevInvoices.map((inv) =>
            inv.id === invoice.id ? { ...inv, status: "sent" } : inv
          )
        );
        toast.success("Facture envoyée avec succès", {
          description: `Email envoyé à ${invoice.clientEmail}`,
        });
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      toast.error("Erreur lors de l'envoi de la facture");
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      {/* En-tête de la page */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Gestion des Factures
        </h1>
        <p className="text-gray-600">
          Gérez toutes les factures de vos clients
        </p>
      </div>

      {/* Barre d'actions et filtres */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-lg">Filtres et Recherche</CardTitle>
              <CardDescription>
                Recherchez et filtrez les factures selon vos besoins
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
            {/* Recherche */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filtre par statut */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="draft">Brouillon</SelectItem>
                <SelectItem value="sent">Envoyée</SelectItem>
                <SelectItem value="paid">Payée</SelectItem>
                <SelectItem value="overdue">En retard</SelectItem>
                <SelectItem value="cancelled">Annulée</SelectItem>
              </SelectContent>
            </Select>

            {/* Filtre par statut de paiement */}
            <Select
              value={paymentStatusFilter}
              onValueChange={setPaymentStatusFilter}
            >
              <SelectTrigger>
                <SelectValue placeholder="Paiement" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les paiements</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="paid">Payé</SelectItem>
                <SelectItem value="partial">Partiel</SelectItem>
                <SelectItem value="refunded">Remboursé</SelectItem>
              </SelectContent>
            </Select>

            {/* Filtre par type de service */}
            <Select
              value={serviceTypeFilter}
              onValueChange={setServiceTypeFilter}
            >
              <SelectTrigger>
                <SelectValue placeholder="Service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les services</SelectItem>
                <SelectItem value="airport_shuttle">
                  Navette aéroport
                </SelectItem>
                <SelectItem value="intercity">Inter-ville</SelectItem>
                <SelectItem value="rental">Location</SelectItem>
              </SelectContent>
            </Select>

            {/* Filtre par date de début */}
            <Input
              type="date"
              value={dateFromFilter}
              onChange={(e) => setDateFromFilter(e.target.value)}
              placeholder="Date de début"
            />

            {/* Filtre par date de fin */}
            <Input
              type="date"
              value={dateToFilter}
              onChange={(e) => setDateToFilter(e.target.value)}
              placeholder="Date de fin"
            />

            {/* Bouton de réinitialisation */}
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
                setPaymentStatusFilter("all");
                setServiceTypeFilter("all");
                setDateFromFilter("");
                setDateToFilter("");
                setCurrentPage(1);

                toast.success("Filtres réinitialisés", {
                  description: "Tous les filtres ont été remis à zéro",
                });
              }}
              className="flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Réinitialiser
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Factures
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.total}
                </p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Payées</p>
                <p className="text-2xl font-bold text-green-600">
                  {stats.paid}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">En Attente</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {stats.pending}
                </p>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">En Retard</p>
                <p className="text-2xl font-bold text-red-600">
                  {stats.overdue}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Chiffre d&apos;affaires
                </p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatPrice(stats.totalRevenue)}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Moyenne Facture
                </p>
                <p className="text-2xl font-bold text-purple-600">
                  {formatPrice(stats.averageInvoice)}
                </p>
              </div>
              <Calendar className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tableau des factures */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des Factures</CardTitle>
          <CardDescription>
            {loading
              ? "Chargement..."
              : `${paginationData.totalItems} facture(s) trouvée(s)`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Affichage des erreurs */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* Indicateur de chargement */}
          {loading && (
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-blue-800">Chargement des factures...</p>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    N° Facture
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Client
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Service
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Échéance
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Montant
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Statut
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Paiement
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900 font-mono">
                          {invoice.invoiceNumber}
                        </p>
                        <p className="text-xs text-gray-500">
                          Réservation: {invoice.bookingCode}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {invoice.clientName}
                        </p>
                        <p className="text-sm text-gray-500">
                          {invoice.clientEmail}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline">
                        {invoice.serviceType === "airport_shuttle"
                          ? "Navette aéroport"
                          : invoice.serviceType === "intercity"
                            ? "Inter-ville"
                            : "Location"}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {formatDate(invoice.issuedDate)}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {formatDate(invoice.dueDate)}
                        </p>
                        {new Date(invoice.dueDate) < new Date() &&
                          invoice.paymentStatus !== "paid" && (
                            <p className="text-xs text-red-600">En retard</p>
                          )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {formatPriceSimple(invoice.totalTTC)}
                        </p>
                        <p className="text-xs text-gray-500">
                          HT: {formatPriceSimple(invoice.subtotal)}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={getStatusColor(invoice.status)}>
                        {invoice.status === "sent"
                          ? "Envoyée"
                          : invoice.status === "paid"
                            ? "Payée"
                            : invoice.status === "pending"
                              ? "En attente"
                              : invoice.status === "overdue"
                                ? "En retard"
                                : invoice.status === "cancelled"
                                  ? "Annulée"
                                  : "Brouillon"}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        className={getPaymentStatusColor(invoice.paymentStatus)}
                      >
                        {invoice.paymentStatus === "paid"
                          ? "Payé"
                          : invoice.paymentStatus === "pending"
                            ? "En attente"
                            : invoice.paymentStatus === "partial"
                              ? "Partiel"
                              : "Remboursé"}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            // Ouvrir la facture dans une nouvelle fenêtre
                            const invoiceWindow = window.open(
                              `/admin/invoices/${invoice.id}`,
                              "_blank"
                            );
                          }}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleSendInvoice(invoice)}
                          disabled={updatingInvoice === invoice.id}
                        >
                          <Send className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            // Télécharger la facture
                            const downloadWindow = window.open(
                              `/admin/invoices/${invoice.id}/download`,
                              "_blank"
                            );
                          }}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteInvoice(invoice.id)}
                          disabled={updatingInvoice === invoice.id}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {paginationData.totalItems === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">
                Aucune facture trouvée avec les critères sélectionnés.
              </p>
            </div>
          )}

          {/* Pagination */}
          {paginationData.totalPages >= 1 && (
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center gap-2">
                <div className="text-sm text-gray-700">
                  Page {currentPage} sur {paginationData.totalPages} -{" "}
                  {paginationData.totalItems} facture(s) au total
                </div>

                {/* Nombre d'éléments par page */}
                <Select
                  value={itemsPerPage.toString()}
                  onValueChange={(value) => {
                    const newItemsPerPage = parseInt(value);
                    setItemsPerPage(newItemsPerPage);
                    const maxPage = Math.ceil(
                      paginationData.totalItems / newItemsPerPage
                    );
                    setCurrentPage(Math.min(currentPage, maxPage));
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Par page" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 par page</SelectItem>
                    <SelectItem value="10">10 par page</SelectItem>
                    <SelectItem value="25">25 par page</SelectItem>
                    <SelectItem value="50">50 par page</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToFirstPage}
                  disabled={currentPage === 1}
                >
                  Première
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Précédent
                </Button>

                <div className="flex items-center gap-1">
                  {Array.from(
                    { length: paginationData.totalPages },
                    (_, index) => {
                      const pageNumber = index + 1;
                      if (
                        pageNumber === 1 ||
                        pageNumber === paginationData.totalPages ||
                        (pageNumber >= currentPage - 1 &&
                          pageNumber <= currentPage + 1)
                      ) {
                        return (
                          <Button
                            key={pageNumber}
                            variant={
                              currentPage === pageNumber ? "default" : "outline"
                            }
                            size="sm"
                            onClick={() => handlePageChange(pageNumber)}
                            className="w-8 h-8 p-0"
                          >
                            {pageNumber}
                          </Button>
                        );
                      } else if (
                        pageNumber === currentPage - 2 ||
                        pageNumber === currentPage + 2
                      ) {
                        return (
                          <span key={pageNumber} className="px-2 text-gray-500">
                            ...
                          </span>
                        );
                      }
                      return null;
                    }
                  )}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === paginationData.totalPages}
                >
                  Suivant
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToLastPage}
                  disabled={currentPage === paginationData.totalPages}
                >
                  Dernière
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
