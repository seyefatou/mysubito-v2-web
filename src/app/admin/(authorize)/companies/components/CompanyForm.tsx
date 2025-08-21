"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    companyService,
    CompanyForm as CompanyFormType,
    Company,
} from "@/lib/companyService";

const companySchema = z.object({
    nomCompagny: z.string().min(2, "Nom de la compagnie trop court"),
    emailCompagny: z.string().email("Email invalide"),
    telephoneCompagny: z.string().min(8, "Numéro invalide"),
    adresseCompagny: z.string().optional(),
    logo: z.string().optional(),
    statut: z.enum(["PENDING", "ACTIVE", "DEACTIVATED", "BANNED", "DELETED"]),
});

type CompanyFormValues = z.infer<typeof companySchema>;

interface Props {
    editingCompany?: Company | null;
    setEditingCompany?: (company: Company | null) => void;
    onSuccess?: () => Promise<void>;
}

export default function CompanyForm({ editingCompany, setEditingCompany, onSuccess }: Props) {
    const [loading, setLoading] = useState(false);

    const form = useForm<CompanyFormValues>({
        resolver: zodResolver(companySchema),
        defaultValues: {
            nomCompagny: "",
            emailCompagny: "",
            telephoneCompagny: "",
            adresseCompagny: "",
            logo: "",
            statut: "ACTIVE",
        },
    });

    // ✅ mémorisation pour éviter le warning de dépendances
    const statuts = useMemo(
        () => ["PENDING", "ACTIVE", "DEACTIVATED", "BANNED", "DELETED"] as const,
        []
    );

    // ✅ cast typé et stable
    const castStatut = useCallback(
        (statut: string): typeof statuts[number] =>
            statuts.includes(statut as typeof statuts[number])
                ? (statut as typeof statuts[number])
                : "ACTIVE",
        [statuts]
    );

    useEffect(() => {
        if (editingCompany) {
            form.reset({
                nomCompagny: editingCompany.nomCompagny,
                emailCompagny: editingCompany.emailCompagny,
                telephoneCompagny: editingCompany.telephoneCompagny,
                adresseCompagny: editingCompany.adresseCompagny || "",
                logo: editingCompany.logo || "",
                statut: castStatut(editingCompany.statut),
            });
        } else {
            form.reset();
        }
    }, [editingCompany, form, castStatut]);

    const onSubmit = async (data: CompanyFormValues) => {
        setLoading(true);
        try {
            const companyData: CompanyFormType = {
                nomCompagny: data.nomCompagny,
                emailCompagny: data.emailCompagny,
                telephoneCompagny: data.telephoneCompagny,
                adresseCompagny: data.adresseCompagny || "",
                logo: data.logo || "",
                statut: data.statut,
            };

            let res;
            if (editingCompany) {
                res = await companyService.updateCompany(editingCompany.id, companyData);
            } else {
                res = await companyService.createCompany(companyData);
            }

            if (res.status !== 200 && res.status !== 201) {
                throw new Error(res.message || "Erreur lors de l'opération");
            }

            alert(`Compagnie ${editingCompany ? "modifiée" : "créée"} avec succès !`);
            form.reset();
            if (onSuccess) await onSuccess();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    const cancel = () => {
        form.reset({
            nomCompagny: "",
            emailCompagny: "",
            telephoneCompagny: "",
            adresseCompagny: "",
            logo: "",
            statut: "ACTIVE",
        });
        if (setEditingCompany) setEditingCompany(null);
    };

    return (
        <Card className="w-full max-w-lg shadow-lg">
            <CardHeader>
                <CardTitle>
                    {editingCompany ? "Modifier une Compagnie" : "Créer une Compagnie"}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="nomCompagny"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nom de la compagnie</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Dream" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="emailCompagny"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="dream@gmail.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="telephoneCompagny"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Téléphone</FormLabel>
                                    <FormControl>
                                        <Input placeholder="+221 77 123 45 67" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="adresseCompagny"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Adresse</FormLabel>
                                    <FormControl>
                                        <Input placeholder="La Place" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="logo"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Logo</FormLabel>
                                    <FormControl>
                                        <Input placeholder="URL du logo" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="statut"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Statut</FormLabel>
                                    <Select
                                        onValueChange={(val) =>
                                            field.onChange(val as CompanyFormType["statut"])
                                        }
                                        value={field.value}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Sélectionner un statut" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {statuts.map((s) => (
                                                <SelectItem key={s} value={s}>
                                                    {s}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex gap-2">
                            <Button type="submit" className="flex-1" disabled={loading}>
                                {loading
                                    ? "En cours..."
                                    : editingCompany
                                        ? "Modifier la Compagnie"
                                        : "Créer la Compagnie"}
                            </Button>
                            {editingCompany && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="flex-1"
                                    onClick={() =>
                                        form.reset({
                                            nomCompagny: "",
                                            emailCompagny: "",
                                            telephoneCompagny: "",
                                            adresseCompagny: "",
                                            logo: "",
                                            statut: "ACTIVE",
                                        })
                                    }
                                >
                                    Annuler
                                </Button>
                            )}
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
