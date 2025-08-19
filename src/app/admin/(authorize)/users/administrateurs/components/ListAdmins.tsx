"use client";

import { useEffect, useState } from "react";
import {
    Card, CardContent, CardHeader, CardTitle
} from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Admin, adminService } from "@/lib/userAdminService";
import { Pencil, RotateCcw } from "lucide-react";
import AdminForm from "./AdminForm";

export default function AdminList() {
    const [admins, setAdmins] = useState<Admin[]>([]);
    const [filteredAdmins, setFilteredAdmins] = useState<Admin[]>([]);
    const [searchNom, setSearchNom] = useState("");
    const [searchRole, setSearchRole] = useState("");
    const [searchTelephone, setSearchTelephone] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize] = useState(5);
    const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);

    useEffect(() => {
        fetchAdmins();
    }, []);

    const fetchAdmins = async () => {
        try {
            const res = await adminService.getAdmins();
            setAdmins(res.data);
            setFilteredAdmins(res.data);
        } catch (err) {
            console.error("Erreur récupération admins:", err);
        }
    };

    const handleFilter = () => {
        let filtered = admins;

        if (searchNom) {
            filtered = filtered.filter(a =>
                `${a.prenom} ${a.nom}`.toLowerCase().includes(searchNom.toLowerCase())
            );
        }
        if (searchRole && searchRole !== "All") {
            filtered = filtered.filter(a =>
                a.role.toLowerCase().includes(searchRole.toLowerCase())
            );
        }
        if (searchTelephone) {
            filtered = filtered.filter(a =>
                a.telephone.includes(searchTelephone)
            );
        }

        setFilteredAdmins(filtered);
        setPage(1);
    };

    const resetFilters = () => {
        setSearchNom("");
        setSearchRole("");
        setSearchTelephone("");
        setFilteredAdmins(admins);
        setPage(1);
    };

    const paginatedAdmins = filteredAdmins.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

    const exportCSV = () => {
        const headers = ["Prénom", "Nom", "Email", "Téléphone", "Adresse", "Rôle", "Statut"];
        const rows = filteredAdmins.map(a => [
            a.prenom, a.nom, a.email, a.telephone, a.adresse, a.role, a.statut
        ]);

        const csvContent =
            "data:text/csv;charset=utf-8," +
            [headers, ...rows].map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "admins.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text("Liste des Administrateurs", 14, 15);
        autoTable(doc, {
            startY: 25,
            head: [["Prénom", "Nom", "Email", "Téléphone", "Adresse", "Rôle", "Statut"]],
            body: filteredAdmins.map(a => [
                a.prenom, a.nom, a.email, a.telephone, a.adresse, a.role, a.statut
            ])
        });
        doc.save("admins.pdf");
    };
    const isFilterActive = searchNom || (searchRole && searchRole !== "All") || searchTelephone;

    return (
        <div className="grid grid-cols-12 gap-6">
            {/* Liste des admins - colonne 8 */}
            <div className="col-span-12 lg:col-span-8">
                <Card className="shadow-lg rounded-2xl">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl font-semibold">Liste des Administrateurs</CardTitle>
                        <div className="flex gap-2">
                            <Button variant="outline" onClick={exportCSV}>Export CSV</Button>
                            <Button variant="outline" onClick={exportPDF}>Export PDF</Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <Input placeholder="Rechercher par nom" value={searchNom} onChange={(e) => setSearchNom(e.target.value)} />
                            <Select onValueChange={(val) => setSearchRole(val)} value={searchRole}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Filtrer par rôle" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="All">Tous</SelectItem>
                                    <SelectItem value="ADMIN">Admin</SelectItem>
                                    <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                                    <SelectItem value="MANAGER">Manager</SelectItem>
                                </SelectContent>
                            </Select>
                            <Input placeholder="Rechercher par téléphone" value={searchTelephone} onChange={(e) => setSearchTelephone(e.target.value)} />
                        </div>

                        <div className="flex justify-end gap-2 mb-4">
                            <Button onClick={handleFilter}>Filtrer</Button>
                            <Button variant="outline" onClick={resetFilters}>
                                <RotateCcw className="w-4 h-4 mr-1" /> Réinitialiser
                            </Button>
                        </div>

                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nom</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Téléphone</TableHead>
                                        <TableHead>Adresse</TableHead>
                                        <TableHead>Rôle</TableHead>
                                        <TableHead>Statut</TableHead>
                                        <TableHead className="text-center">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {paginatedAdmins.length > 0 ? paginatedAdmins.map(admin => (
                                        <TableRow key={admin.id} className="hover:bg-muted/50 transition">
                                            <TableCell>{admin.prenom} {admin.nom}</TableCell>
                                            <TableCell>{admin.email}</TableCell>
                                            <TableCell>{admin.telephone}</TableCell>
                                            <TableCell>{admin.adresse}</TableCell>
                                            <TableCell>
                                                <span className="px-2 py-1 rounded-lg text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">{admin.role}</span>
                                            </TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${admin.statut === "ACTIVE" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"}`}>
                                                    {admin.statut}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex justify-center gap-2">
                                                <Button size="sm" variant="outline" onClick={() => setEditingAdmin(admin)}>
                                                    <Pencil className="w-4 h-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    )) : (
                                        <TableRow>
                                            <TableCell colSpan={7} className="text-center text-gray-500">Aucun administrateur trouvé.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>

                        <div className="flex justify-between items-center mt-6">
                            <Button variant="outline" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Précédent</Button>
                            <span>Page {page} / {Math.ceil(filteredAdmins.length / pageSize) || 1}</span>
                            <Button variant="outline" onClick={() => setPage((p) => p < Math.ceil(filteredAdmins.length / pageSize) ? p + 1 : p)} disabled={page >= Math.ceil(filteredAdmins.length / pageSize)}>Suivant</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Formulaire - colonne 4 */}
            <div className="col-span-12 lg:col-span-4">
                <AdminForm editingAdmin={editingAdmin} onSuccess={fetchAdmins} />
            </div>
        </div>
    );
}
