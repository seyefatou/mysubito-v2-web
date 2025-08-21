import React from "react";
import CompanyList from "./components/CompanyList"; // Assure-toi que ce chemin est correct

const CompaniesPage = () => {
    return (
        <main>
            <div className="container mx-auto py-8 px-4">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Compagnies</h1>
                    <p className="text-gray-600">
                        Consultez et gérez la liste des compagnies enregistrées.
                    </p>
                    <CompanyList />
                </div>
            </div>
        </main>
    );
};

export default CompaniesPage;
