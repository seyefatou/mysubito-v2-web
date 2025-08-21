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
import { Pencil, RotateCcw } from "lucide-react";
import { driverService, Driver } from "@/lib/driverService";
import DriverForm from "./DriverForm";

export default function DriverList() {
    const [drivers, setDrivers] = useState<Driver[]>([]);
    const [filteredDrivers, setFilteredDrivers] = useState<Driver[]>([]);
    const [searchNom, setSearchNom] = useState("");
    const [searchStatut, setSearchStatut] = useState("");
    const [searchTelephone, setSearchTelephone] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize] = useState(5);
    const [editingDriver, setEditingDriver] = useState<Driver | null>(null);

    useEffect(() => {
        fetchDrivers();
    }, []);

    const fetchDrivers = async () => {
        try {
            const res = await driverService.getDrivers();
            setDrivers(res.data);
            setFilteredDrivers(res.data);
        } catch (err) {
            console.error("Erreur récupération des drivers:", err);
        }
    };

    const handleFilter = () => {
        let filtered = drivers;

        if (searchNom) {
            filtered = filtered.filter(d =>
                `${d.prenom} ${d.nom}`.toLowerCase().includes(searchNom.toLowerCase())
            );
        }
        if (searchStatut && searchStatut !== "All") {
            filtered = filtered.filter(d =>
                d.statut.toLowerCase() === searchStatut.toLowerCase()
            );
        }
        if (searchTelephone) {
            filtered = filtered.filter(d =>
                d.telephone.includes(searchTelephone)
            );
        }

        setFilteredDrivers(filtered);
        setPage(1);
    };

    const resetFilters = () => {
        setSearchNom("");
        setSearchStatut("");
        setSearchTelephone("");
        setFilteredDrivers(drivers);
        setPage(1);
    };

    const paginatedDrivers = filteredDrivers.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

    const exportCSV = () => {
        const headers = ["Prénom", "Nom", "Email", "Téléphone", "Adresse", "Rôle", "Statut"];
        const rows = filteredDrivers.map(d => [
            d.prenom, d.nom, d.email, d.telephone, d.adresse, d.role, d.statut
        ]);

        const csvContent =
            "data:text/csv;charset=utf-8," +
            [headers, ...rows].map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "drivers.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text("Liste des Drivers", 14, 15);
        autoTable(doc, {
            startY: 25,
            head: [["Prénom", "Nom", "Email", "Téléphone", "Adresse", "Rôle", "Statut"]],
            body: filteredDrivers.map(d => [
                d.prenom, d.nom, d.email, d.telephone, d.adresse, d.role, d.statut
            ])
        });
        doc.save("drivers.pdf");
    };

    return (
        <div className="grid grid-cols-12 gap-6">
            {/* Liste des drivers */}
            <div className="col-span-12 lg:col-span-8">
                <Card className="shadow-lg rounded-2xl">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl font-semibold">Liste des Drivers</CardTitle>
                        <div className="flex gap-2">
                            <Button variant="outline" onClick={exportCSV}>Export CSV</Button>
                            <Button variant="outline" onClick={exportPDF}>Export PDF</Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <Input placeholder="Rechercher par nom" value={searchNom} onChange={e => setSearchNom(e.target.value)} />
                            <Select onValueChange={val => setSearchStatut(val)} value={searchStatut}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Filtrer par statut" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="All">Tous</SelectItem>
                                    <SelectItem value="ACTIVE">Actif</SelectItem>
                                    <SelectItem value="DEACTIVATED">Désactivé</SelectItem>
                                    <SelectItem value="BANNED">Banni</SelectItem>
                                </SelectContent>
                            </Select>
                            <Input placeholder="Rechercher par téléphone" value={searchTelephone} onChange={e => setSearchTelephone(e.target.value)} />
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
                                    {paginatedDrivers.length > 0 ? paginatedDrivers.map(driver => (
                                        <TableRow key={driver.id} className="hover:bg-muted/50 transition">
                                            <TableCell>{driver.prenom} {driver.nom}</TableCell>
                                            <TableCell>{driver.email}</TableCell>
                                            <TableCell>{driver.telephone}</TableCell>
                                            <TableCell>{driver.adresse}</TableCell>
                                            <TableCell>
                                                <span className="px-2 py-1 rounded-lg text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">{driver.role}</span>
                                            </TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${driver.statut === "ACTIVE" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"}`}>
                                                    {driver.statut}
                                                </span>
                                            </TableCell>
                                            <TableCell className="flex justify-center gap-2">
                                                <Button size="sm" variant="outline" onClick={() => setEditingDriver(driver)}>
                                                    <Pencil className="w-4 h-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    )) : (
                                        <TableRow>
                                            <TableCell colSpan={7} className="text-center text-gray-500">Aucun driver trouvé.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>

                        <div className="flex justify-between items-center mt-6">
                            <Button variant="outline" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Précédent</Button>
                            <span>Page {page} / {Math.ceil(filteredDrivers.length / pageSize) || 1}</span>
                            <Button variant="outline" onClick={() => setPage(p => p < Math.ceil(filteredDrivers.length / pageSize) ? p + 1 : p)} disabled={page >= Math.ceil(filteredDrivers.length / pageSize)}>Suivant</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Formulaire - colonne 4 */}
            <div className="col-span-12 lg:col-span-4">
                <DriverForm editingDriver={editingDriver} onSuccess={fetchDrivers} />
            </div>
        </div>
    );
}
