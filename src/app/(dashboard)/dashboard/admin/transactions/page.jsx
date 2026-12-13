"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";

const TransactionsPage = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let ignore = false;

        const loadTransactions = async () => {
            try {
                const result = await apiFetch("/admin/transactions");

                if (!ignore) {
                    setTransactions(result.data);
                }
            } catch (error) {
                if (!ignore) toast.error(error.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        loadTransactions();

        return () => {
            ignore = true;
        };
    }, []);

    if (loading) return <p>Loading transactions...</p>;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E]">
                    Transactions
                </h2>
                <p className="mt-2 text-sm text-[#80675B]">
                    View all vendor subscription payments.
                </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#F0DDCD] bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#FFF9F2] text-[#8B1E1E]">
                        <tr>
                            <th className="p-4">Vendor</th>
                            <th className="p-4">Plan</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4">Payment Status</th>
                            <th className="p-4">Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {transactions.map((transaction) => (
                            <tr key={transaction._id} className="border-t border-[#F0DDCD]">
                                <td className="p-4">
                                    {transaction.vendor?.name || "Vendor"}
                                </td>
                                <td className="p-4 capitalize">
                                    {transaction.plan}
                                </td>
                                <td className="p-4 font-bold">
                                    ৳{transaction.amount}
                                </td>
                                <td className="p-4">
                                    {transaction.status}
                                </td>
                                <td className="p-4">
                                    {transaction.createdAt
                                        ? new Date(transaction.createdAt).toLocaleDateString()
                                        : "N/A"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {transactions.length === 0 && (
                    <p className="p-8 text-center text-[#80675B]">
                        No transactions found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default TransactionsPage;