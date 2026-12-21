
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
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
} from "recharts";
const COLORS = ["#F07818", "#16A34A", "#DC2626"];
const Overview = () => {
    const [stats, setStats] = useState({
        totalOrders: 0,
        pendingOrders: 0,
        acceptedOrders: 0,
        rejectedOrders: 0,
    });
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        let ignore = false;
        const fetchDashboard = async () => {
            try {
                const result = await apiFetch("/customer/dashboard");
                if (!ignore) {
                    setStats(result.stats);
                }
            } catch (error) {
                if (!ignore) {
                    toast.error(error.message);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };
        fetchDashboard();
        return () => {
            ignore = true;
        };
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
    const orderChartData = [
        {
            name: "Pending",
            value: Number(stats.pendingOrders) || 0,
        },
        {
            name: "Accepted",
            value: Number(stats.acceptedOrders) || 0,
        },
        {
            name: "Rejected",
            value: Number(stats.rejectedOrders) || 0,
        },
    ];
    if (loading) {
        return (
            <div className="flex min-h-75 items-center justify-center">
                <Loader2
                    className="animate-spin text-[#C62828]"
                    size={35}
                />
            </div>
        );
    }
    return (
        <div className="min-w-0 space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-[#8B1E1E]">
                    Customer Overview
                </h1>
                <p className="mt-2 text-sm text-[#80675B]">
                    Track your orders and enjoy your favorite pizzas.
                </p>
            </div>
            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {statCards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <div
                            key={card.title}
                            className="min-w-0 rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-5"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="text-sm text-[#80675B]">
                                        {card.title}
                                    </p>
                                    <h2 className="mt-3 text-3xl font-bold text-[#3D2924]">
                                        {card.value ?? 0}
                                    </h2>
                                </div>
                                <div className={`shrink-0 rounded-xl p-3 ${card.bg}`}>
                                    <Icon className={card.color} size={25} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="min-w-0 rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-4 shadow-sm sm:p-5">
                <h2 className="mb-5 text-lg font-bold text-[#8B1E1E] sm:text-xl">
                    Order Status Overview
                </h2>
                <div className="h-72 w-full min-w-0 sm:h-80">
                    {orderChartData.some((item) => item.value > 0) ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={orderChartData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius="65%"
                                    label
                                >
                                    {orderChartData.map((entry, index) => (
                                        <Cell
                                            key={entry.name}
                                            fill={COLORS[index]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend
                                    wrapperStyle={{ fontSize: "12px" }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex h-full items-center justify-center text-center text-sm text-gray-500">
                            No order data available yet.
                        </div>
                    )}
                </div>
            </div>
            <div className="overflow-hidden rounded-2xl bg-linear-to-r from-[#8B1E1E] to-[#C62828] p-5 text-white shadow-md sm:p-6 md:p-8">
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
