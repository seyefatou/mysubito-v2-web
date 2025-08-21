"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-toastify";
import { driverService, Driver, DriverForm as DriverFormType } from "@/lib/driverService";

const driverSchema = z.object({
    prenom: z.string().min(2, "Prénom trop court"),
    nom: z.string().min(2, "Nom trop court"),
    email: z.string().email("Email invalide"),
    telephone: z.string().min(8, "Téléphone invalide"),
    adresse: z.string(),
    password: z.string().min(4, "Mot de passe trop court").optional(),
    role: z.enum(["DRIVER_COMPAGNY"]),
    statut: z.enum(["ACTIVE", "DEACTIVATED", "BANNED"]),
});

type DriverFormValues = z.infer<typeof driverSchema>;

interface Props {
    editingDriver?: Driver | null;
    onSuccess?: () => Promise<void>;
}

export default function DriverForm({ editingDriver, onSuccess }: Props) {
    const [loading, setLoading] = useState(false);

    const form = useForm<DriverFormValues>({
        resolver: zodResolver(driverSchema),
        defaultValues: {
            prenom: "",
            nom: "",
            email: "",
            telephone: "",
            adresse: "",
            password: "",
            role: "DRIVER_COMPAGNY",
            statut: "DEACTIVATED",
        },
    });

    const statuts = useMemo(() => ["ACTIVE", "DEACTIVATED", "BANNED"] as const, []);
    const castStatut = useCallback(
        (statut: string): typeof statuts[number] =>
            statuts.includes(statut as typeof statuts[number])
                ? (statut as typeof statuts[number])
                : "DEACTIVATED",
        [statuts]
    );

    useEffect(() => {
        if (editingDriver) {
            form.reset({
                prenom: editingDriver.prenom,
                nom: editingDriver.nom,
                email: editingDriver.email,
                telephone: editingDriver.telephone,
                adresse: editingDriver.adresse,
                password: "",
                role: "DRIVER_COMPAGNY",
                statut: castStatut(editingDriver.statut),
            });
        } else {
            form.reset();
        }
    }, [editingDriver, form, castStatut]);

    const onSubmit = async (data: DriverFormValues) => {
        setLoading(true);
        try {
            const driverData: DriverFormType = {
                prenom: data.prenom,
                nom: data.nom,
                email: data.email,
                telephone: data.telephone,
                adresse: data.adresse,
                password: data.password,
                role: data.role,
                statut: data.statut,
            };

            let res;
            if (editingDriver) {
                res = await driverService.updateDriver(editingDriver.id!, driverData);
            } else {
                res = await driverService.createDriver(driverData);
            }

            if (res.status !== 200 && res.status !== 201) {
                throw new Error(res.message || "Erreur lors de l'opération");
            }

            toast.success(`Driver ${editingDriver ? "modifié" : "créé"} avec succès !`);
            form.reset();
            if (onSuccess) await onSuccess();
        } catch (err: unknown) {
            console.error(err);

            if (err instanceof Error) {
                toast.error(err.message);
            } else {
                toast.error("Impossible de traiter la requête.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        form.reset();
    };

    return (
        <Card className="w-full max-w-lg shadow-lg">
            <CardHeader>
                <CardTitle>{editingDriver ? "Modifier un Driver" : "Créer un Driver"}</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField control={form.control} name="prenom" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Prénom</FormLabel>
                                <FormControl><Input placeholder="Abdou" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="nom" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nom</FormLabel>
                                <FormControl><Input placeholder="Sy" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl><Input placeholder="abdou@gmail.com" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="telephone" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Téléphone</FormLabel>
                                <FormControl><Input placeholder="+221766666666" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="adresse" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Adresse</FormLabel>
                                <FormControl><Input placeholder="Fass" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="password" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Mot de passe</FormLabel>
                                <FormControl><Input type="password" placeholder="••••••" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="statut" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Statut</FormLabel>
                                <Select value={field.value} onValueChange={(val) => field.onChange(val as DriverFormType["statut"])}>
                                    <SelectTrigger><SelectValue placeholder="Sélectionner un statut" /></SelectTrigger>
                                    <SelectContent>
                                        {statuts.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <div className="flex gap-2">
                            <Button type="submit" className="flex-1" disabled={loading}>
                                {loading ? "En cours..." : editingDriver ? "Modifier le Driver" : "Créer le Driver"}
                            </Button>
                            {editingDriver && (
                                <Button type="button" variant="outline" className="flex-1" onClick={handleCancel}>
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
