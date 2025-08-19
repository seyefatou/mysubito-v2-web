"use client";

import { useEffect, useState } from "react";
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
import { adminService, AdminForm as AdminFormType, Admin } from "@/lib/userAdminService";

const adminSchema = z.object({
    prenom: z.string().min(2, "Prénom trop court"),
    nom: z.string().min(2, "Nom trop court"),
    email: z.string().email("Email invalide"),
    telephone: z.string().min(8, "Numéro invalide"),
    adresse: z.string().optional(),
    role: z.enum([
        "ADMIN",
        "PARTNER",
        "USER_PARTNER",
        "COMPAGNY",
        "USER_COMPAGNY",
        "CUSTOMER",
        "DRIVER_PARTNER",
        "DRIVER_COMPAGNY",
        "DETAILLANT",
    ]),
    password: z.string().min(6, "Mot de passe trop court"),
    statut: z.enum([
        "PENDING",
        "ACTIVE",
        "DEACTIVATED",
        "BANNED",
        "DELETED",
        "PAID",
        "CONFIRMED",
        "CANCELLED",
        "COMPLETED",
        "REFUNDED",
    ]),
});

type AdminFormValues = z.infer<typeof adminSchema>;

interface Props {
    editingAdmin?: Admin | null;
    onSuccess?: () => Promise<void>;
}

export default function AdminForm({ editingAdmin, onSuccess }: Props) {
    const [loading, setLoading] = useState(false);

    const form = useForm<AdminFormValues>({
        resolver: zodResolver(adminSchema),
        defaultValues: {
            prenom: "",
            nom: "",
            email: "",
            telephone: "",
            adresse: "",
            role: "ADMIN",
            password: "",
            statut: "ACTIVE",
        },
    });

    const roles = [
        "ADMIN",
        "PARTNER",
        "USER_PARTNER",
        "COMPAGNY",
        "USER_COMPAGNY",
        "CUSTOMER",
        "DRIVER_PARTNER",
        "DRIVER_COMPAGNY",
        "DETAILLANT",
    ] as const;

    const statuts = [
        "PENDING",
        "ACTIVE",
        "DEACTIVATED",
        "BANNED",
        "DELETED",
        "PAID",
        "CONFIRMED",
        "CANCELLED",
        "COMPLETED",
        "REFUNDED",
    ] as const;

    const castRole = (role: string) => (roles.includes(role as any) ? (role as typeof roles[number]) : "ADMIN");
    const castStatut = (statut: string) => (statuts.includes(statut as any) ? (statut as typeof statuts[number]) : "ACTIVE");

    useEffect(() => {
        if (editingAdmin) {
            form.reset({
                prenom: editingAdmin.prenom,
                nom: editingAdmin.nom,
                email: editingAdmin.email,
                telephone: editingAdmin.telephone,
                adresse: editingAdmin.adresse || "",
                role: castRole(editingAdmin.role),
                password: "",
                statut: castStatut(editingAdmin.statut),
            });
        } else {
            form.reset();
        }
    }, [editingAdmin]);

    const onSubmit = async (data: AdminFormValues) => {
        setLoading(true);
        try {
            const adminData: AdminFormType = {
                prenom: data.prenom,
                nom: data.nom,
                email: data.email,
                telephone: data.telephone,
                adresse: data.adresse || "",
                role: data.role,
                statut: data.statut,
                password: data.password,
            };

            let res;
            if (editingAdmin) {
                res = await adminService.updateAdmin(editingAdmin.id, adminData);
            } else {
                res = await adminService.createAdmin(adminData);
            }
            console.log("Response:", res);
            if (res.status !== 200 && res.status !== 201) {
                throw new Error(res.message || "Erreur lors de l'opération");
            }

            alert(`Administrateur ${editingAdmin ? "modifié" : "créé"} avec succès !`);
            form.reset();
            if (onSuccess) await onSuccess();
        } catch (err) {
            console.error(err);
            alert("Impossible de créer/modifier l'admin");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-lg shadow-lg">
            <CardHeader>
                <CardTitle>{editingAdmin ? "Modifier un Administrateur" : "Créer un Administrateur"}</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="prenom"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Prénom</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Jean" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="nom"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nom</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Dupont" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="exemple@mail.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="telephone"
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
                            name="adresse"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Adresse</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Dakar" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="role"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Rôle</FormLabel>
                                    <Select onValueChange={(val) => field.onChange(val as AdminFormType["role"])} value={field.value}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Choisir un rôle" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="ADMIN">ADMIN</SelectItem>
                                            <SelectItem value="PARTNER">PARTNER</SelectItem>
                                            <SelectItem value="USER_PARTNER">USER_PARTNER</SelectItem>
                                            <SelectItem value="COMPAGNY">COMPAGNY</SelectItem>
                                            <SelectItem value="USER_COMPAGNY">USER_COMPAGNY</SelectItem>
                                            <SelectItem value="CUSTOMER">CUSTOMER</SelectItem>
                                            <SelectItem value="DRIVER_PARTNER">DRIVER_PARTNER</SelectItem>
                                            <SelectItem value="DRIVER_COMPAGNY">DRIVER_COMPAGNY</SelectItem>
                                            <SelectItem value="DETAILLANT">DETAILLANT</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Mot de passe</FormLabel>
                                    <FormControl>
                                        <Input type="password" placeholder="********" {...field} />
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
                                    <Select onValueChange={(val) => field.onChange(val as AdminFormType["statut"])} value={field.value}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Sélectionner un statut" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="PENDING">PENDING</SelectItem>
                                            <SelectItem value="ACTIVE">ACTIVE</SelectItem>
                                            <SelectItem value="DEACTIVATED">DEACTIVATED</SelectItem>
                                            <SelectItem value="BANNED">BANNED</SelectItem>
                                            <SelectItem value="DELETED">DELETED</SelectItem>
                                            <SelectItem value="PAID">PAID</SelectItem>
                                            <SelectItem value="CONFIRMED">CONFIRMED</SelectItem>
                                            <SelectItem value="CANCELLED">CANCELLED</SelectItem>
                                            <SelectItem value="COMPLETED">COMPLETED</SelectItem>
                                            <SelectItem value="REFUNDED">REFUNDED</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? "En cours..." : editingAdmin ? "Modifier l'Admin" : "Créer l'Admin"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
