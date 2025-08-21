"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation"; // hook pour extraire compagnyId depuis URL
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { UserCompany, userCompanyService } from "@/lib/userCompanyService";
import { Pencil, RotateCcw } from "lucide-react";
import UserCompanyForm from "./components/UserCompanyForm"; // Assurez-vous que le chemin est correct

export default function UserCompanyList() {
    
    const pathname = usePathname(); // ex: /companies/1/users
    const compagnyId = Number(pathname.split("/")[2]); // segment dynamique

    const [users, setUsers] = useState<UserCompany[]>([]);
    const [filteredUsers, setFilteredUsers] = useState<UserCompany[]>([]);
    const [searchNom, setSearchNom] = useState("");
    const [searchTelephone, setSearchTelephone] = useState("");
    const [searchStatut, setSearchStatut] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize] = useState(5);
    const [editingUser, setEditingUser] = useState<UserCompany | null>(null);

    useEffect(() => {
        if (compagnyId) fetchUsers();
    }, [compagnyId]);

    const fetchUsers = async () => {
        try {
            const res = await userCompanyService.getUserCompanies({ compagnyId: 1, statut: "ACTIVE", page: 1, pageSize: 10 });
            setUsers(res.ddata);
            setFilteredUsers(res.ddata);
        } catch (err) {
            console.error("Erreur récupération des user companies:", err);
        }
    };

    const handleFilter = () => {
        let filtered = users;
        if (searchNom) {
            filtered = filtered.filter(u =>
                `${u.prenom} ${u.nom}`.toLowerCase().includes(searchNom.toLowerCase())
            );
        }
        if (searchStatut && searchStatut !== "All") {
            filtered = filtered.filter(u =>
                u.statut.toLowerCase() === searchStatut.toLowerCase()
            );
        }
        if (searchTelephone) {
            filtered = filtered.filter(u =>
                u.telephone.includes(searchTelephone)
            );
        }
        setFilteredUsers(filtered);
        setPage(1);
    };

    const resetFilters = () => {
        setSearchNom("");
        setSearchTelephone("");
        setSearchStatut("");
        setFilteredUsers(users);
        setPage(1);
    };

    const paginatedUsers = filteredUsers.slice((page - 1) * pageSize, page * pageSize);

    const exportCSV = () => {
        const headers = ["Prénom", "Nom", "Email", "Téléphone", "Adresse", "Statut"];
        const rows = filteredUsers.map(u => [u.prenom, u.nom, u.email, u.telephone, u.adresse, u.statut]);
        const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "user_companies.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text("Liste des Users Company", 14, 15);
        autoTable(doc, {
            startY: 25,
            head: [["Prénom", "Nom", "Email", "Téléphone", "Adresse", "Statut"]],
            body: filteredUsers.map(u => [u.prenom, u.nom, u.email, u.telephone, u.adresse, u.statut])
        });
        doc.save("user_companies.pdf");
    };

    return (
        <div className="grid grid-cols-12 gap-6">
            {/* Liste des users - colonne 8 */}
            <div className="col-span-12 lg:col-span-8">
                <Card className="shadow-lg rounded-2xl">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl font-semibold">Liste des Users Company</CardTitle>
                        <div className="flex gap-2">
                            <Button variant="outline" onClick={exportCSV}>Export CSV</Button>
                            <Button variant="outline" onClick={exportPDF}>Export PDF</Button>
                        </div>
                    </CardHeader>
                    <CardContent>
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
                                </SelectContent>
                            </Select>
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
                                        <TableHead>Statut</TableHead>
                                        <TableHead className="text-center">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {paginatedUsers.length > 0 ? paginatedUsers.map(user => (
                                        <TableRow key={user.id} className="hover:bg-muted/50 transition">
                                            <TableCell>{user.prenom} {user.nom}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell>{user.telephone}</TableCell>
                                            <TableCell>{user.adresse}</TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${user.statut === "ACTIVE" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"}`}>
                                                    {user.statut}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex justify-center gap-2">
                                                <Button size="sm" variant="outline" onClick={() => setEditingUser(user)}>
                                                    <Pencil className="w-4 h-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    )) : (
                                        <TableRow>
                                            <TableCell colSpan={6} className="text-center text-gray-500">Aucun user trouvé.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>

                        <div className="flex justify-between items-center mt-6">
                            <Button variant="outline" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Précédent</Button>
                            <span>Page {page} / {Math.ceil(filteredUsers.length / pageSize) || 1}</span>
                            <Button variant="outline" onClick={() => setPage((p) => p < Math.ceil(filteredUsers.length / pageSize) ? p + 1 : p)} disabled={page >= Math.ceil(filteredUsers.length / pageSize)}>Suivant</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Formulaire - colonne 4 */}
            <div className="col-span-12 lg:col-span-4">
                <UserCompanyForm compagnyId={compagnyId} editingUserCompany={editingUser} onSuccess={fetchUsers} />
            </div>
        </div>
    );
}
