
"use client";

import { useEffect, useState } from "react";
import {
    ShoppingBag,
    Clock,
    CheckCircle,
    XCircle,
    Loader2,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";

const Overview = () => {
    const [stats, setStats] = useState({
        totalOrders: 0,
        pendingOrders: 0,
        acceptedOrders: 0,
        rejectedOrders: 0,
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const result = await apiFetch(
                    "/customer/dashboard"
                );

                setStats(result.stats);

            } catch (error) {
                toast.error(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const statCards = [
        {
            title: "Total Orders",
            value: stats.totalOrders,
            icon: ShoppingBag,
            color: "text-[#C62828]",
            bg: "bg-[#FCE9DC]",
        },
        {
            title: "Pending Orders",
            value: stats.pendingOrders,
            icon: Clock,
            color: "text-[#F07818]",
            bg: "bg-orange-100",
        },
        {
            title: "Accepted Orders",
            value: stats.acceptedOrders,
            icon: CheckCircle,
            color: "text-green-600",
            bg: "bg-green-100",
        },
        {
            title: "Rejected Orders",
            value: stats.rejectedOrders,
            icon: XCircle,
            color: "text-red-600",
            bg: "bg-red-100",
        },
    ];

    if (loading) {
        return (
            <div className="flex min-h-75 items-center justify-center">
                <Loader2 className="animate-spin text-[#C62828]" size={35} />
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div>
                <h1 className="text-2xl font-bold text-[#8B1E1E]">
                    Customer Overview
                </h1>

                <p className="mt-2 text-sm text-[#80675B]">
                    Track your orders and enjoy your favorite pizzas.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {statCards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-sm text-[#80675B]">
                                        {card.title}
                                    </p>

                                    <h2 className="mt-3 text-3xl font-bold text-[#3D2924]">
                                        {card.value}
                                    </h2>
                                </div>

                                <div className={`rounded-xl p-3 ${card.bg}`}>
                                    <Icon className={card.color} size={25} />
                                </div>

                            </div>
                        </div>
                    );
                })}

            </div>

            {/* Welcome Card */}
            <div className="overflow-hidden rounded-2xl bg-linear-to-r from-[#8B1E1E] to-[#C62828] p-6 text-white shadow-md md:p-8">

                <h2 className="text-xl font-bold md:text-2xl">
                    Welcome to PizzaHub!
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-white/85">
                    Your favorite pizza is just a few clicks away.
                    Explore delicious menu items, place your orders
                    and track every delivery from your dashboard.
                </p>

            </div>

        </div>
    );
};

export default Overview;
