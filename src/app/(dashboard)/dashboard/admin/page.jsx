
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import {
    Users,
    Store,
    UserRound,
    Pizza,
    Clock,
    CreditCard,
} from "lucide-react";

const AdminPage = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalVendors: 0,
        totalCustomers: 0,
        totalMenuItems: 0,
        pendingMenuItems: 0,
        totalTransactions: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        const loadStats = async () => {
            try {
                setError("");

                const result = await apiFetch("/admin/stats");

                if (!ignore) {
                    setStats(result.stats);
                }
            } catch (error) {
                console.error("Admin stats error:", error);

                if (!ignore) {
                    setError(error.message || "Failed to load dashboard!");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadStats();

        return () => {
            ignore = true;
        };
    }, []);

    const cards = [
        {
            title: "Total Users",
            value: stats.totalUsers,
            icon: Users,
            color: "text-blue-600",
            bg: "bg-blue-50",
        },
        {
            title: "Total Vendors",
            value: stats.totalVendors,
            icon: Store,
            color: "text-purple-600",
            bg: "bg-purple-50",
        },
        {
            title: "Total Customers",
            value: stats.totalCustomers,
            icon: UserRound,
            color: "text-green-600",
            bg: "bg-green-50",
        },
        {
            title: "Total Menu Items",
            value: stats.totalMenuItems,
            icon: Pizza,
            color: "text-orange-600",
            bg: "bg-orange-50",
        },
        {
            title: "Pending Items",
            value: stats.pendingMenuItems,
            icon: Clock,
            color: "text-yellow-600",
            bg: "bg-yellow-50",
        },
        {
            title: "Transactions",
            value: stats.totalTransactions,
            icon: CreditCard,
            color: "text-red-600",
            bg: "bg-red-50",
        },
    ];

    if (loading) {
        return (
            <div className="flex min-h-75 items-center justify-center">
                <p className="font-semibold text-[#8B1E1E]">
                    Loading dashboard...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                <p className="font-semibold text-red-700">
                    {error}
                </p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-3 rounded-lg bg-[#C62828] px-4 py-2 text-sm font-semibold text-white"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Heading */}
            <div>
                <h1 className="text-2xl font-black text-[#8B1E1E]">
                    Admin Dashboard
                </h1>

                <p className="mt-2 text-sm text-[#80675B]">
                    Monitor and manage your PizzaHub platform.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-2xl border border-[#F0DDCD] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-semibold text-[#80675B]">
                                    {card.title}
                                </p>

                                <div className={`rounded-xl p-3 ${card.bg}`}>
                                    <Icon className={`h-6 w-6 ${card.color}`} />
                                </div>
                            </div>

                            <p className={`mt-4 text-3xl font-black ${card.color}`}>
                                {card.value}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AdminPage;
