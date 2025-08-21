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
import {
    userCompanyService,
    UserCompany,
    UserCompanyForm as UserCompanyFormType,
} from "@/lib/userCompanyService";
import { toast } from "react-toastify";

// ================== Constantes ==================

const statuts = [
    "PENDING",
    "ACTIVE",
    "DEACTIVATED",
    "BANNED",
    "DELETED",
] as const;

const userCompanySchema = z.object({
    prenom: z.string().min(2, { message: "Le prénom doit contenir au moins 2 caractères." }),
    nom: z.string().min(2, { message: "Le nom doit contenir au moins 2 caractères." }),
    email: z.string().email({ message: "Adresse email invalide." }),
    telephone: z.string().min(8, { message: "Le numéro de téléphone est invalide." }),
    adresse: z.string().optional(),
    password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères." }),
    statut: z.enum(statuts, { message: "Statut invalide" }),
    compagnyId: z.number().min(1, { message: "ID compagnie invalide." }),
});

type UserCompanyFormValues = z.infer<typeof userCompanySchema>;

interface Props {
    compagnyId: number; // <-- reçu en paramètre
    editingUserCompany?: UserCompany | null;
    onSuccess?: () => Promise<void>;
}

export default function UserCompanyForm({
    compagnyId,
    editingUserCompany,
    onSuccess,
}: Props) {
    const [loading, setLoading] = useState(false);

    const form = useForm<UserCompanyFormValues>({
        resolver: zodResolver(userCompanySchema),
        defaultValues: {
            prenom: "",
            nom: "",
            email: "",
            telephone: "",
            adresse: "",
            password: "",
            statut: "ACTIVE",
            compagnyId, // <-- valeur par défaut depuis props
        },
    });

    const castStatut = useCallback(
        (statut: unknown): typeof statuts[number] =>
            statuts.includes(statut as typeof statuts[number])
                ? (statut as typeof statuts[number])
                : "ACTIVE",
        []
    );

    useEffect(() => {
        if (editingUserCompany) {
            form.reset({
                prenom: editingUserCompany.prenom,
                nom: editingUserCompany.nom,
                email: editingUserCompany.email,
                telephone: editingUserCompany.telephone,
                adresse: editingUserCompany.adresse || "",
                password: "",
                statut: castStatut(editingUserCompany.statut),
                compagnyId: editingUserCompany.compagnyId,
            });
        } else {
            form.reset({ ...form.getValues(), compagnyId }); // <-- reset avec compagnyId
        }
    }, [editingUserCompany, castStatut, form, compagnyId]);

    const onSubmit = async (data: UserCompanyFormValues) => {
        setLoading(true);
        try {
            const payload: UserCompanyFormType = {
                ...data,
                role: "USER_COMPAGNY",
            };

            const res = editingUserCompany
                ? await userCompanyService.updateUserCompany(editingUserCompany.id, payload)
                : await userCompanyService.createUserCompany(payload);

            if (res.status !== 200 && res.status !== 201) {
                throw new Error(res.message || "Erreur lors de l'opération");
            }

            toast.success(res.message || `Utilisateur ${editingUserCompany ? "modifié" : "créé"} avec succès !`);
            form.reset({ ...form.getValues(), compagnyId }); // <-- reset avec compagnyId
            if (onSuccess) await onSuccess();
        } catch (err) {
            const e = err as Error;
            console.error(e);
            toast.error(e.message || "Impossible de traiter la requête.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-lg shadow-lg">
            <CardHeader>
                <CardTitle>
                    {editingUserCompany
                        ? "Modifier un utilisateur Compagnie"
                        : "Créer un utilisateur Compagnie"}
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
                                        onValueChange={(val) =>
                                            field.onChange(val as UserCompanyFormType["statut"])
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
                        {/* Bouton submit */}
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading
                                ? "En cours..."
                                : editingUserCompany
                                    ? "Modifier l'utilisateur"
                                    : "Créer l'utilisateur"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
