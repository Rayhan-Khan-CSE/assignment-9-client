
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

import {
    Pizza,
    CheckCircle,
    Clock,
    PackageCheck,
    Crown,
} from "lucide-react";

const VendorPage = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const result = await apiFetch(
                    "/vendor/dashboard"
                );

                setStats(result.stats);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    const cards = [
        {
            title: "Total Menu Items",
            value: stats?.totalItems,
            icon: Pizza,
        },
        {
            title: "Active Menu Items",
            value: stats?.activeItems,
            icon: CheckCircle,
        },
        {
            title: "Pending Orders",
            value: stats?.pendingOrders,
            icon: Clock,
        },
        {
            title: "Accepted Orders",
            value: stats?.acceptedOrders,
            icon: PackageCheck,
        },
    ];

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return <p className="text-red-600">{error}</p>;
    }

    return (
        <div className="space-y-7">

            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E]">
                    Vendor Overview
                </h2>

                <p className="mt-2 text-sm text-[#80675B]">
                    Manage your menu items and customer orders.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-2xl border border-[#F0DDCD] bg-white p-5 shadow-sm"
                        >
                            <div className="flex items-center justify-between">

                                <div className="rounded-xl bg-[#FCE9DC] p-3 text-[#C62828]">
                                    <Icon size={24} />
                                </div>

                            </div>

                            <h3 className="mt-5 text-3xl font-black text-[#8B1E1E]">
                                {card.value}
                            </h3>

                            <p className="mt-1 text-sm text-[#80675B]">
                                {card.title}
                            </p>
                        </div>
                    );
                })}

            </div>

            <div className="rounded-2xl border border-[#F0DDCD] bg-white p-6">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-[#FCE9DC] p-3 text-[#C62828]">
                        <Crown size={26} />
                    </div>

                    <div>
                        <p className="text-sm text-[#80675B]">
                            Current Subscription Plan
                        </p>

                        <h3 className="text-2xl font-black text-[#8B1E1E]">
                            {stats?.plan || "Free"}
                        </h3>
                    </div>

                </div>

                <p className="mt-4 text-sm text-[#80675B]">
                    {stats?.plan === "Premium"
                        ? "Enjoy unlimited active menu items!"
                        : `You can have up to ${Math.max(
                            0,
                            3 - stats.activeItems
                        )} more active menu items on your Free plan.`}
                </p>

            </div>

        </div>
    );
};

export default VendorPage;
