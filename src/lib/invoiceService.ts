// Service pour gérer les factures

export interface Invoice {
  id: number;
  invoiceNumber: string;
  bookingId: number;
  bookingCode: string;
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;
  serviceType: "airport_shuttle" | "intercity" | "rental";
  basePrice: number;
  supplements: Supplement[];
  totalSupplements: number;
  subtotal: number;
  tva: number;
  totalTTC: number;
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled" | "pending";
  paymentStatus: "pending" | "paid" | "partial" | "refunded";
  paymentMethod?: string;
  dueDate: string;
  issuedDate: string;
  paidDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Supplement {
  id: number;
  description: string;
  price: number;
  quantity?: number;
  type: "baggage" | "baby_seat" | "pet" | "extra_address" | "other";
}

export interface InvoiceFilters {
  search?: string;
  status?: string;
  paymentStatus?: string;
  serviceType?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  limit?: number;
}

export interface InvoiceStats {
  total: number;
  paid: number;
  pending: number;
  overdue: number;
  totalRevenue: number;
  averageInvoice: number;
}

export interface InvoicesResponse {
  success: boolean;
  data: {
    invoices: Invoice[];
    stats: InvoiceStats;
    pagination: {
      currentPage: number;
      totalPages: number;
      totalItems: number;
      itemsPerPage: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
  };
  message?: string;
}

// Mock data pour les factures
const mockInvoices: Invoice[] = [
  {
    id: 1,
    invoiceNumber: "FAC-BK001-1703123456789",
    bookingId: 1,
    bookingCode: "BK001",
    clientName: "Jean Dupont",
    clientEmail: "jean.dupont@email.com",
    clientPhone: "+221 77 123 4567",
    clientAddress: "123 Rue de la Paix, Dakar",
    serviceType: "airport_shuttle",
    basePrice: 25000,
    supplements: [
      {
        id: 1,
        description: "2 petit(s) bagage(s)",
        price: 4000,
        quantity: 2,
        type: "baggage",
      },
      {
        id: 2,
        description: "1 grand(s) bagage(s)",
        price: 3000,
        quantity: 1,
        type: "baggage",
      },
    ],
    totalSupplements: 7000,
    subtotal: 25000,
    tva: 5760,
    totalTTC: 37760,
    status: "sent",
    paymentStatus: "paid",
    paymentMethod: "Carte bancaire",
    dueDate: "2024-01-15",
    issuedDate: "2024-01-01",
    paidDate: "2024-01-02",
    notes: "Paiement reçu avec succès",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-02T00:00:00Z",
  },
  {
    id: 2,
    invoiceNumber: "FAC-BK002-1703123456790",
    bookingId: 2,
    bookingCode: "BK002",
    clientName: "Marie Martin",
    clientEmail: "marie.martin@email.com",
    clientPhone: "+221 77 234 5678",
    clientAddress: "456 Avenue des Fleurs, Saint-Louis",
    serviceType: "intercity",
    basePrice: 18000,
    supplements: [
      {
        id: 3,
        description: "Siège bébé",
        price: 5000,
        quantity: 1,
        type: "baby_seat",
      },
    ],
    totalSupplements: 5000,
    subtotal: 18000,
    tva: 4140,
    totalTTC: 27140,
    status: "sent",
    paymentStatus: "pending",
    paymentMethod: undefined,
    dueDate: "2024-01-20",
    issuedDate: "2024-01-05",
    paidDate: undefined,
    notes: "En attente de paiement",
    createdAt: "2024-01-05T00:00:00Z",
    updatedAt: "2024-01-05T00:00:00Z",
  },
];

// Fonction pour récupérer toutes les factures
export async function fetchInvoices(
  filters: InvoiceFilters = {}
): Promise<InvoicesResponse> {
  try {
    // Simuler un délai réseau
    await new Promise((resolve) => setTimeout(resolve, 500));

    let filteredInvoices = [...mockInvoices];

    // Filtrage par recherche
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredInvoices = filteredInvoices.filter(
        (invoice) =>
          invoice.invoiceNumber.toLowerCase().includes(searchTerm) ||
          invoice.clientName.toLowerCase().includes(searchTerm) ||
          invoice.bookingCode.toLowerCase().includes(searchTerm)
      );
    }

    // Filtrage par statut
    if (filters.status && filters.status !== "all") {
      filteredInvoices = filteredInvoices.filter(
        (invoice) => invoice.status === filters.status
      );
    }

    // Filtrage par statut de paiement
    if (filters.paymentStatus && filters.paymentStatus !== "all") {
      filteredInvoices = filteredInvoices.filter(
        (invoice) => invoice.paymentStatus === filters.paymentStatus
      );
    }

    // Filtrage par type de service
    if (filters.serviceType && filters.serviceType !== "all") {
      filteredInvoices = filteredInvoices.filter(
        (invoice) => invoice.serviceType === filters.serviceType
      );
    }

    // Filtrage par date
    if (filters.dateFrom) {
      filteredInvoices = filteredInvoices.filter(
        (invoice) => new Date(invoice.issuedDate) >= new Date(filters.dateFrom!)
      );
    }

    if (filters.dateTo) {
      filteredInvoices = filteredInvoices.filter(
        (invoice) => new Date(invoice.issuedDate) <= new Date(filters.dateTo!)
      );
    }

    // Pagination
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedInvoices = filteredInvoices.slice(startIndex, endIndex);

    // Calculer les statistiques
    const stats: InvoiceStats = {
      total: filteredInvoices.length,
      paid: filteredInvoices.filter((inv) => inv.paymentStatus === "paid")
        .length,
      pending: filteredInvoices.filter((inv) => inv.paymentStatus === "pending")
        .length,
      overdue: filteredInvoices.filter(
        (inv) =>
          inv.paymentStatus === "pending" && new Date(inv.dueDate) < new Date()
      ).length,
      totalRevenue: filteredInvoices
        .filter((inv) => inv.paymentStatus === "paid")
        .reduce((sum, inv) => sum + inv.totalTTC, 0),
      averageInvoice:
        filteredInvoices.length > 0
          ? filteredInvoices.reduce((sum, inv) => sum + inv.totalTTC, 0) /
            filteredInvoices.length
          : 0,
    };

    // Informations de pagination
    const totalPages = Math.ceil(filteredInvoices.length / limit);
    const pagination = {
      currentPage: page,
      totalPages,
      totalItems: filteredInvoices.length,
      itemsPerPage: limit,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };

    return {
      success: true,
      data: {
        invoices: paginatedInvoices,
        stats,
        pagination,
      },
    };
  } catch (error) {
    console.error("Erreur lors de la récupération des factures:", error);
    return {
      success: false,
      data: {
        invoices: [],
        stats: {
          total: 0,
          paid: 0,
          pending: 0,
          overdue: 0,
          totalRevenue: 0,
          averageInvoice: 0,
        },
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalItems: 0,
          itemsPerPage: 10,
          hasNextPage: false,
          hasPreviousPage: false,
        },
      },
      message: "Erreur lors de la récupération des factures",
    };
  }
}

// Fonction pour récupérer une facture par ID
export async function fetchInvoiceById(
  invoiceId: number
): Promise<Invoice | null> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const invoice = mockInvoices.find((inv) => inv.id === invoiceId);
    return invoice || null;
  } catch (error) {
    console.error("Erreur lors de la récupération de la facture:", error);
    return null;
  }
}

// Fonction pour créer une nouvelle facture
export async function createInvoice(
  invoiceData: Omit<Invoice, "id" | "createdAt" | "updatedAt">
): Promise<Invoice | null> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const newInvoice: Invoice = {
      ...invoiceData,
      id: mockInvoices.length + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockInvoices.push(newInvoice);
    return newInvoice;
  } catch (error) {
    console.error("Erreur lors de la création de la facture:", error);
    return null;
  }
}

// Fonction pour mettre à jour le statut d'une facture
export async function updateInvoiceStatus(
  invoiceId: number,
  status: Invoice["status"]
): Promise<boolean> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const invoiceIndex = mockInvoices.findIndex((inv) => inv.id === invoiceId);
    if (invoiceIndex !== -1) {
      mockInvoices[invoiceIndex].status = status;
      mockInvoices[invoiceIndex].updatedAt = new Date().toISOString();
      return true;
    }
    return false;
  } catch (error) {
    console.error("Erreur lors de la mise à jour du statut:", error);
    return false;
  }
}

// Fonction pour mettre à jour le statut de paiement d'une facture
export async function updateInvoicePaymentStatus(
  invoiceId: number,
  paymentStatus: Invoice["paymentStatus"],
  paymentMethod?: string
): Promise<boolean> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const invoiceIndex = mockInvoices.findIndex((inv) => inv.id === invoiceId);
    if (invoiceIndex !== -1) {
      mockInvoices[invoiceIndex].paymentStatus = paymentStatus;
      if (paymentMethod) {
        mockInvoices[invoiceIndex].paymentMethod = paymentMethod;
      }
      if (paymentStatus === "paid") {
        mockInvoices[invoiceIndex].paidDate = new Date().toISOString();
      }
      mockInvoices[invoiceIndex].updatedAt = new Date().toISOString();
      return true;
    }
    return false;
  } catch (error) {
    console.error(
      "Erreur lors de la mise à jour du statut de paiement:",
      error
    );
    return false;
  }
}

// Fonction pour supprimer une facture
export async function deleteInvoice(invoiceId: number): Promise<boolean> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const invoiceIndex = mockInvoices.findIndex((inv) => inv.id === invoiceId);
    if (invoiceIndex !== -1) {
      mockInvoices.splice(invoiceIndex, 1);
      return true;
    }
    return false;
  } catch (error) {
    console.error("Erreur lors de la suppression de la facture:", error);
    return false;
  }
}
