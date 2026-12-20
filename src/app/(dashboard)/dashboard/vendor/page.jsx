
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

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from "recharts";

const VendorPage = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        const loadDashboard = async () => {
            try {
                const result = await apiFetch("/vendor/dashboard");

                if (!ignore) {
                    setStats(result.stats);
                }
            } catch (error) {
                if (!ignore) {
                    setError(error.message || "Failed to load dashboard!");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadDashboard();

        return () => {
            ignore = true;
        };
    }, []);

    const cards = [
        {
            title: "Total Menu Items",
            value: stats?.totalItems ?? 0,
            icon: Pizza,
        },
        {
            title: "Active Menu Items",
            value: stats?.activeItems ?? 0,
            icon: CheckCircle,
        },
        {
            title: "Pending Orders",
            value: stats?.pendingOrders ?? 0,
            icon: Clock,
        },
        {
            title: "Accepted Orders",
            value: stats?.acceptedOrders ?? 0,
            icon: PackageCheck,
        },
    ];

    const vendorChartData = stats
        ? [
            {
                name: "Menu Items",
                value: Number(stats.totalItems) || 0,
            },
            {
                name: "Active Items",
                value: Number(stats.activeItems) || 0,
            },
            {
                name: "Pending Orders",
                value: Number(stats.pendingOrders) || 0,
            },
            {
                name: "Accepted Orders",
                value: Number(stats.acceptedOrders) || 0,
            },
        ]
        : [];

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
        return <p className="text-red-600">{error}</p>;
    }

    return (
        <div className="space-y-7">

            {/* Heading */}
            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E]">
                    Vendor Overview
                </h2>

                <p className="mt-2 text-sm text-[#80675B]">
                    Manage your menu items and customer orders.
                </p>
            </div>

            {/* Statistics Cards */}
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

            {/* Vendor Bar Chart */}
            <div className="rounded-2xl border border-[#F0DDCD] bg-white p-5 shadow-sm">
                <h2 className="mb-5 text-xl font-bold text-[#8B1E1E]">
                    Menu and Order Statistics
                </h2>

                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={vendorChartData}>
                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="name" />

                            <YAxis allowDecimals={false} />

                            <Tooltip />

                            <Legend />

                            <Bar
                                dataKey="value"
                                name="Total"
                                fill="#C62828"
                                radius={[6, 6, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Subscription Card */}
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
                            3 - (Number(stats?.activeItems) || 0)
                        )} more active menu items on your Free plan.`}
                </p>
            </div>

        </div>
    );
};

export default VendorPage;
