"use client";

import { useEffect, useState } from "react";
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
import { Button } from "@/components/ui/button";
import { Pencil, Users } from "lucide-react";
import { Company, companyService } from "@/lib/companyService";
import CompanyForm from "./CompanyForm";

interface Props {
    onViewUsers?: (companyId: number) => void; // callback pour afficher les users
}

export default function CompanyList({ onViewUsers }: Props) {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [searchNom, setSearchNom] = useState("");
    const [editingCompany, setEditingCompany] = useState<Company | null>(null);

    useEffect(() => {
        fetchCompanies();
    }, []);

    const fetchCompanies = async () => {
        try {
            const res = await companyService.getCompanies();
            setCompanies(res.ddata); // récupération du tableau de compagnies
        } catch (err) {
            console.error("Erreur récupération compagnies:", err);
        }
    };

    const handleCancelEdit = () => {
        setEditingCompany(null);
    };

    return (
        <div className="grid grid-cols-12 gap-6">
            {/* Liste des compagnies - colonne 8 */}
            <div className="col-span-12 lg:col-span-8">
                <Card className="shadow-lg rounded-2xl">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl font-semibold">Liste des Compagnies</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <Input
                                placeholder="Rechercher par nom"
                                value={searchNom}
                                onChange={(e) => setSearchNom(e.target.value)}
                            />
                        </div>

                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nom</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Téléphone</TableHead>
                                        <TableHead>Adresse</TableHead>
                                        <TableHead className="text-center">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {companies.length > 0 ? companies
                                        .filter(c => c.nomCompagny.toLowerCase().includes(searchNom.toLowerCase()))
                                        .map(company => (
                                            <TableRow key={company.id} className="hover:bg-muted/50 transition">
                                                <TableCell>{company.nomCompagny}</TableCell>
                                                <TableCell>{company.emailCompagny}</TableCell>
                                                <TableCell>{company.telephoneCompagny}</TableCell>
                                                <TableCell>{company.adresseCompagny}</TableCell>
                                                <TableCell className="flex justify-center gap-2">
                                                    <Button size="sm" variant="outline" onClick={() => setEditingCompany(company)}>
                                                        <Pencil className="w-4 h-4" />
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => onViewUsers?.(company.id)}
                                                    >
                                                        <Users className="w-4 h-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        )) : (
                                        <TableRow>
                                            <TableCell colSpan={5} className="text-center text-gray-500">
                                                Aucune compagnie trouvée.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Formulaire - colonne 4 */}
            <div className="col-span-12 lg:col-span-4">
                <CompanyForm
                    editingCompany={editingCompany}
                    setEditingCompany={setEditingCompany}
                    
                    onSuccess={fetchCompanies}
                />
            </div>
        </div>
    );
}
