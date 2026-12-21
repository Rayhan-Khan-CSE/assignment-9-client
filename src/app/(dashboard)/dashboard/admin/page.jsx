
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
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";
const COLORS = ["#C62828", "#F07818", "#16A34A"];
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
    const userChartData = [
        { name: "Vendors", value: Number(stats.totalVendors) || 0 },
        { name: "Customers", value: Number(stats.totalCustomers) || 0 },
    ];
    const platformChartData = [
        {
            name: "Menu Items",
            value: Number(stats.totalMenuItems) || 0,
        },
        {
            name: "Pending Items",
            value: Number(stats.pendingMenuItems) || 0,
        },
        {
            name: "Transactions",
            value: Number(stats.totalTransactions) || 0,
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
                <p className="font-semibold text-red-700">{error}</p>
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
        <div className="min-w-0 space-y-6">
            <div>
                <h1 className="text-2xl font-black text-[#8B1E1E]">
                    Admin Dashboard
                </h1>
                <p className="mt-2 text-sm text-[#80675B]">
                    Monitor and manage your PizzaHub platform.
                </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <div
                            key={card.title}
                            className="min-w-0 rounded-2xl border border-[#F0DDCD] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-semibold text-[#80675B]">
                                    {card.title}
                                </p>
                                <div className={`shrink-0 rounded-xl p-3 ${card.bg}`}>
                                    <Icon className={`h-6 w-6 ${card.color}`} />
                                </div>
                            </div>
                            <p className={`mt-4 text-3xl font-black ${card.color}`}>
                                {card.value ?? 0}
                            </p>
                        </div>
                    );
                })}
            </div>
            <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-2">
                <div className="min-w-0 rounded-2xl border border-[#F0DDCD] bg-white p-4 shadow-sm sm:p-5">
                    <h2 className="mb-5 text-lg font-bold text-[#8B1E1E]">
                        User Distribution
                    </h2>
                    <div className="h-72 w-full min-w-0 sm:h-80">
                        {userChartData.some((item) => item.value > 0) ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={userChartData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius="65%"
                                        label
                                    >
                                        {userChartData.map((entry, index) => (
                                            <Cell
                                                key={entry.name}
                                                fill={COLORS[index]}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend
                                        wrapperStyle={{
                                            fontSize: "12px",
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex h-full items-center justify-center text-sm text-gray-500">
                                No user data available.
                            </div>
                        )}
                    </div>
                </div>
                <div className="min-w-0 rounded-2xl border border-[#F0DDCD] bg-white p-4 shadow-sm sm:p-5">
                    <h2 className="mb-5 text-lg font-bold text-[#8B1E1E]">
                        Platform Statistics
                    </h2>
                    <div className="h-72 w-full min-w-0 sm:h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={platformChartData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: -15,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis
                                    dataKey="name"
                                    tick={{ fontSize: 11 }}
                                    interval={0}
                                />
                                <YAxis
                                    allowDecimals={false}
                                    tick={{ fontSize: 11 }}
                                    width={40}
                                />
                                <Tooltip />
                                <Legend
                                    wrapperStyle={{
                                        fontSize: "12px",
                                    }}
                                />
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
            </div>
        </div>
    );
};
export default AdminPage;
