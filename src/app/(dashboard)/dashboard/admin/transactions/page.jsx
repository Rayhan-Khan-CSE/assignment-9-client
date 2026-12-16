
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";
import { Loader2, ReceiptText } from "lucide-react";

const TransactionsPage = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const fetchTransactions = async () => {
            try {
                const result = await apiFetch("/admin/transactions");

                if (isMounted) {
                    setTransactions(result.data || []);
                }
            } catch (error) {
                console.error("Failed to fetch transactions:", error);
                if (isMounted) {
                    toast.error("Failed to load transactions!");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchTransactions();

        return () => {
            isMounted = false;
        };
    }, []);

    const formatAmount = (amount, currency = "usd") => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: currency.toUpperCase(),
        }).format(Number(amount || 0) / 100);
    };

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="flex min-h-100 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-[#C62828]" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Page Heading */}
            <div>
                <h1 className="text-2xl font-bold text-[#8B1E1E] md:text-3xl">
                    Transactions
                </h1>
                <p className="mt-2 text-sm text-[#80675B]">
                    View and manage all platform transactions.
                </p>
            </div>

            {/* Total Transactions */}
            <div className="rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-5 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCE9DC]">
                        <ReceiptText className="h-6 w-6 text-[#C62828]" />
                    </div>

                    <div>
                        <p className="text-sm font-medium text-[#80675B]">
                            Total Transactions
                        </p>
                        <h2 className="mt-1 text-2xl font-bold text-[#3D2924]">
                            {transactions.length}
                        </h2>
                    </div>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="overflow-hidden rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-275 text-left">
                        <thead className="border-b border-[#F0DDCD] bg-[#FFF9F2]">
                            <tr className="text-sm font-semibold text-[#3D2924]">
                                <th className="px-5 py-4">Transaction ID</th>
                                <th className="px-5 py-4">Vendor</th>
                                <th className="px-5 py-4">Email</th>
                                <th className="px-5 py-4">Plan</th>
                                <th className="px-5 py-4">Amount</th>
                                <th className="px-5 py-4">Payment Method</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4">Date</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#F0DDCD]">
                            {transactions.length > 0 ? (
                                transactions.map((transaction) => (
                                    <tr
                                        key={transaction._id || transaction.sessionId}
                                        className="text-sm transition hover:bg-[#FFF9F2]"
                                    >
                                        {/* Transaction ID */}
                                        <td className="whitespace-nowrap px-5 py-4 font-medium text-[#3D2924]">
                                            {transaction.sessionId || "N/A"}
                                        </td>

                                        {/* Vendor */}
                                        <td className="whitespace-nowrap px-5 py-4 font-medium text-[#3D2924]">
                                            {transaction.vendorName || "N/A"}
                                        </td>

                                        {/* Email */}
                                        <td className="whitespace-nowrap px-5 py-4 text-[#80675B]">
                                            {transaction.email ||
                                                transaction.customerEmail ||
                                                "N/A"}
                                        </td>

                                        {/* Plan */}
                                        <td className="whitespace-nowrap px-5 py-4 text-[#80675B]">
                                            {transaction.type ||
                                                transaction.plan ||
                                                "N/A"}
                                        </td>

                                        {/* Amount */}
                                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#3D2924]">
                                            {formatAmount(
                                                transaction.amount_total ??
                                                    transaction.amount,
                                                transaction.currency || "usd"
                                            )}
                                        </td>

                                        {/* Payment Method */}
                                        <td className="whitespace-nowrap px-5 py-4 text-[#80675B]">
                                            {transaction.paymentMethod || "N/A"}
                                        </td>

                                        {/* Status */}
                                        <td className="whitespace-nowrap px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                    transaction.status?.toLowerCase() ===
                                                        "paid" ||
                                                    transaction.payment_status ===
                                                        "paid"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-yellow-100 text-yellow-700"
                                                }`}
                                            >
                                                {transaction.status ||
                                                    transaction.payment_status ||
                                                    "Pending"}
                                            </span>
                                        </td>

                                        {/* Date */}
                                        <td className="whitespace-nowrap px-5 py-4 text-[#80675B]">
                                            {formatDate(
                                                transaction.createdAt ||
                                                    transaction.payment_date
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="8"
                                        className="px-5 py-12 text-center text-sm text-[#80675B]"
                                    >
                                        No transactions found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TransactionsPage;
