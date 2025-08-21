"use client";

import { useEffect, useState, useCallback } from "react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Customer, customerService, CustomerListResponse } from "@/lib/customerService";
import { Pencil, RotateCcw } from "lucide-react";
import CustomerForm from "./CustomerForm";

export default function CustomerList() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [total, setTotal] = useState(0);
    const [searchNom, setSearchNom] = useState("");
    const [searchTelephone, setSearchTelephone] = useState("");
    const [searchStatut, setSearchStatut] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize] = useState(2);
    const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

    const fetchCustomers = useCallback(async () => {
        try {
            const res: CustomerListResponse = await customerService.getCustomers(page, pageSize);
            setCustomers(res.data.list);
            setTotal(res.data.total);
        } catch (err) {
            console.error("Erreur récupération clients:", err);
        }
    }, [page, pageSize]);

    useEffect(() => {
        fetchCustomers();
    }, [fetchCustomers]);

    const handleFilter = () => {
        setPage(1);
        fetchCustomers();
    };

    const resetFilters = () => {
        setSearchNom("");
        setSearchTelephone("");
        setSearchStatut("");
        setPage(1);
        fetchCustomers();
    };

    const exportCSV = () => {
        const headers = ["Prénom", "Nom", "Email", "Téléphone", "Adresse", "Statut"];
        const rows = customers.map(c => [
            c.prenom, c.nom, c.email, c.telephone, c.adresse, c.statut
        ]);

        const csvContent =
            "data:text/csv;charset=utf-8," +
            [headers, ...rows].map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "clients.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text("Liste des Clients", 14, 15);
        autoTable(doc, {
            startY: 25,
            head: [["Prénom", "Nom", "Email", "Téléphone", "Adresse", "Statut"]],
            body: customers.map(c => [
                c.prenom, c.nom, c.email, c.telephone, c.adresse, c.statut
            ])
        });
        doc.save("clients.pdf");
    };

    return (
        <div className="grid grid-cols-12 gap-6">
            {/* Liste des clients - colonne 8 */}
            <div className="col-span-12 lg:col-span-8">
                <Card className="shadow-lg rounded-2xl">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl font-semibold">Liste des Clients</CardTitle>
                        <div className="flex gap-2">
                            <Button variant="outline" onClick={exportCSV}>Export CSV</Button>
                            <Button variant="outline" onClick={exportPDF}>Export PDF</Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {/* filtres */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <Input placeholder="Rechercher par nom" value={searchNom} onChange={(e) => setSearchNom(e.target.value)} />
                            <Input placeholder="Rechercher par téléphone" value={searchTelephone} onChange={(e) => setSearchTelephone(e.target.value)} />
                            <Select onValueChange={(val) => setSearchStatut(val)} value={searchStatut}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Filtrer par statut" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="All">Tous</SelectItem>
                                    <SelectItem value="PENDING">En attente</SelectItem>
                                    <SelectItem value="ACTIVE">Actif</SelectItem>
                                    <SelectItem value="DEACTIVATED">Désactivé</SelectItem>
                                    <SelectItem value="BANNED">Banni</SelectItem>
                                    <SelectItem value="DELETED">Supprimé</SelectItem>
                                    <SelectItem value="PAID">Payé</SelectItem>
                                    <SelectItem value="CONFIRMED">Confirmé</SelectItem>
                                    <SelectItem value="CANCELLED">Annulé</SelectItem>
                                    <SelectItem value="COMPLETED">Complété</SelectItem>
                                    <SelectItem value="REFUNDED">Remboursé</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex justify-end gap-2 mb-4">
                            <Button onClick={handleFilter}>Filtrer</Button>
                            <Button variant="outline" onClick={resetFilters}>
                                <RotateCcw className="w-4 h-4 mr-1" /> Réinitialiser
                            </Button>
                        </div>

                        {/* tableau */}
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nom</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Téléphone</TableHead>
                                        <TableHead>Adresse</TableHead>
                                        <TableHead>Statut</TableHead>
                                        <TableHead className="text-center">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {customers.length > 0 ? customers.map(customer => (
                                        <TableRow key={customer.id} className="hover:bg-muted/50 transition">
                                            <TableCell>{customer.prenom} {customer.nom}</TableCell>
                                            <TableCell>{customer.email}</TableCell>
                                            <TableCell>{customer.telephone}</TableCell>
                                            <TableCell>{customer.adresse}</TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${customer.statut === "ACTIVE" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"}`}>
                                                    {customer.statut}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex justify-center gap-2">
                                                <Button size="sm" variant="outline" onClick={() => setEditingCustomer(customer)}>
                                                    <Pencil className="w-4 h-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    )) : (
                                        <TableRow>
                                            <TableCell colSpan={6} className="text-center text-gray-500">Aucun client trouvé.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>

                        {/* pagination */}
                        <div className="flex justify-between items-center mt-6">
                            <Button
                                variant="outline"
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                            >
                                Précédent
                            </Button>
                            <span>Page {page} / {Math.ceil(total / pageSize) || 1}</span>
                            <Button
                                variant="outline"
                                onClick={() => setPage((p) => (p < Math.ceil(total / pageSize) ? p + 1 : p))}
                                disabled={page >= Math.ceil(total / pageSize)}
                            >
                                Suivant
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Formulaire - colonne 4 */}
            <div className="col-span-12 lg:col-span-4">
                <CustomerForm editingCustomer={editingCustomer} onSuccess={fetchCustomers} />
            </div>
        </div>
    );
}
