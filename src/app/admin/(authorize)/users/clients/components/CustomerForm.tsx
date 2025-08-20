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
import {
    Customer,
    CustomerForm as CustomerFormType,
    customerService,
} from "@/lib/customerService";

const customerSchema = z.object({
    prenom: z.string().min(2, "Prénom trop court"),
    nom: z.string().min(2, "Nom trop court"),
    email: z.string().email("Email invalide"),
    telephone: z.string().min(8, "Numéro invalide"),
    adresse: z.string().optional(),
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

type CustomerFormValues = z.infer<typeof customerSchema>;

interface Props {
    editingCustomer?: Customer | null;
    onSuccess?: () => Promise<void>;
}

export default function CustomerForm({ editingCustomer, onSuccess }: Props) {
    const [loading, setLoading] = useState(false);

    const form = useForm<CustomerFormValues>({
        resolver: zodResolver(customerSchema),
        defaultValues: {
            prenom: "",
            nom: "",
            email: "",
            telephone: "",
            adresse: "",
            password: "",
            statut: "ACTIVE",
        },
    });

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

    const castStatut = (statut: string) =>
        statuts.includes(statut as any)
            ? (statut as (typeof statuts)[number])
            : "ACTIVE";

    useEffect(() => {
        if (editingCustomer) {
            form.reset({
                prenom: editingCustomer.prenom,
                nom: editingCustomer.nom,
                email: editingCustomer.email,
                telephone: editingCustomer.telephone,
                adresse: editingCustomer.adresse || "",
                password: "",
                statut: castStatut(editingCustomer.statut),
            });
        } else {
            form.reset();
        }
    }, [editingCustomer]);

    const onSubmit = async (data: CustomerFormValues) => {
        setLoading(true);
        try {
            const customerData: CustomerFormType = {
                prenom: data.prenom,
                nom: data.nom,
                email: data.email,
                telephone: data.telephone,
                adresse: data.adresse || "",
                statut: data.statut,
                password: data.password,
            };

            let res;
            if (editingCustomer) {
                res = await customerService.updateCustomer(
                    editingCustomer.id,
                    customerData
                );
            } else {
                res = await customerService.createCustomer(customerData);
            }
            console.log("Response:", res);

            if (res.status !== 200 && res.status !== 201) {
                throw new Error(res.message || "Erreur lors de l'opération");
            }

            alert(
                `Client ${editingCustomer ? "modifié" : "créé"} avec succès !`
            );
            form.reset();
            if (onSuccess) await onSuccess();
        } catch (err) {
            console.error(err);
            alert("Impossible de créer/modifier le client");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-lg shadow-lg">
            <CardHeader>
                <CardTitle>
                    {editingCustomer
                        ? "Modifier un Client"
                        : "Créer un Client"}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-4"
                    >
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
                                        <Input
                                            placeholder="Dupont"
                                            {...field}
                                        />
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
                                        <Input
                                            placeholder="exemple@mail.com"
                                            {...field}
                                        />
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
                                        <Input
                                            placeholder="+221 77 123 45 67"
                                            {...field}
                                        />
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
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Mot de passe</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="password"
                                            placeholder="********"
                                            {...field}
                                        />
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
                                            field.onChange(
                                                val as CustomerFormType["statut"]
                                            )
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
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading
                                ? "En cours..."
                                : editingCustomer
                                    ? "Modifier le Client"
                                    : "Créer le Client"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
