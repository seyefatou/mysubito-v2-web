"use client";

import { useEffect, useState, useCallback } from "react";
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

// Constantes typées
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

const adminSchema = z.object({
    prenom: z.string().min(2, "Prénom trop court"),
    nom: z.string().min(2, "Nom trop court"),
    email: z.string().email("Email invalide"),
    telephone: z.string().min(8, "Numéro invalide"),
    adresse: z.string().optional(),
    role: z.enum(roles),
    password: z.string().min(6, "Mot de passe trop court"),
    statut: z.enum(statuts),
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

    // Cast role & statut avec typage strict
    const castRole = useCallback(
        (role: unknown): typeof roles[number] =>
            roles.includes(role as typeof roles[number]) ? (role as typeof roles[number]) : "ADMIN",
        []
    );

    const castStatut = useCallback(
        (statut: unknown): typeof statuts[number] =>
            statuts.includes(statut as typeof statuts[number]) ? (statut as typeof statuts[number]) : "ACTIVE",
        []
    );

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
    }, [editingAdmin, castRole, castStatut, form]);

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

            const res = editingAdmin
                ? await adminService.updateAdmin(editingAdmin.id, adminData)
                : await adminService.createAdmin(adminData);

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
                <CardTitle>
                    {editingAdmin ? "Modifier un Administrateur" : "Créer un Administrateur"}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        {/* Prénom */}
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
                        {/* Nom */}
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
                        {/* Email */}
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
                        {/* Téléphone */}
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
                        {/* Adresse */}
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
                        {/* Rôle */}
                        <FormField
                            control={form.control}
                            name="role"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Rôle</FormLabel>
                                    <Select
                                        onValueChange={(val) => field.onChange(val as AdminFormType["role"])}
                                        value={field.value}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Choisir un rôle" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {roles.map((r) => (
                                                <SelectItem key={r} value={r}>
                                                    {r}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {/* Mot de passe */}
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
                        {/* Statut */}
                        <FormField
                            control={form.control}
                            name="statut"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Statut</FormLabel>
                                    <Select
                                        onValueChange={(val) => field.onChange(val as AdminFormType["statut"])}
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
                        {/* Bouton submit */}
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading
                                ? "En cours..."
                                : editingAdmin
                                    ? "Modifier l'Admin"
                                    : "Créer l'Admin"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
