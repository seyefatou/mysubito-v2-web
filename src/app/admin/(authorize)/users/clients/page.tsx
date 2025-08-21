import React from "react";
import CustomerList from "./components/CustomerList";

const ClientsPage = () => {
    return (
        <main>
            <div className="container mx-auto py-8 px-4">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Clients</h1>
                    <p className="text-gray-600">
                        Consultez et gérez la liste des clients enregistrés.
                    </p>
                    <CustomerList />
                </div>
            </div>

        </main>
    );
};

export default ClientsPage;