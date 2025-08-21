import React from "react";
import AdminList from "./components/ListAdmins";

const AdminUsersPage = () => {
    return (
        <main>
            <div className="container mx-auto py-8 px-4">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Administrateurs</h1>
                    <p className="text-gray-600">
                        Gérez vos préférences et configurations du système
                    </p>
                    <AdminList />
                </div>
            </div>

        </main>
    );
};

export default AdminUsersPage;