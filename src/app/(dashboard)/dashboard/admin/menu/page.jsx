"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";

const MenuPage = () => {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [loading, setLoading] = useState(true);

    const loadItems = async () => {
        try {
            const result = await apiFetch("/admin/menu-items");
            setItems(result.data);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let ignore = false;

        const fetchItems = async () => {
            try {
                const result = await apiFetch("/admin/menu-items");
                if (!ignore) setItems(result.data);
            } catch (error) {
                if (!ignore) toast.error(error.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        fetchItems();

        return () => {
            ignore = true;
        };
    }, []);

    const updateStatus = async (id, newStatus) => {
        try {
            await apiFetch(`/admin/menu-items/${id}/status`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ status: newStatus }),
            });

            toast.success(`Item ${newStatus.toLowerCase()}!`);
            loadItems();
        } catch (error) {
            toast.error(error.message);
        }
    };

    const deleteItem = async (id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) {
            return;
        }

        try {
            await apiFetch(`/admin/menu-items/${id}`, {
                method: "DELETE",
            });

            toast.success("Menu item deleted!");
            loadItems();
        } catch (error) {
            toast.error(error.message);
        }
    };

    const filteredItems = items.filter((item) => {
        const matchesSearch = item.name
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
            status === "all" || item.status === status;

        return matchesSearch && matchesStatus;
    });

    if (loading) return <p>Loading menu items...</p>;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E]">
                    Manage Menu Items
                </h2>
                <p className="mt-2 text-sm text-[#80675B]">
                    Review and manage all submitted menu items.
                </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search menu item..."
                    className="h-11 flex-1 rounded-xl border border-[#EAD7C7] px-4"
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="h-11 rounded-xl border border-[#EAD7C7] bg-white px-4"
                >
                    <option value="all">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#F0DDCD] bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#FFF9F2] text-[#8B1E1E]">
                        <tr>
                            <th className="p-4">Item Name</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredItems.map((item) => (
                            <tr key={item._id} className="border-t border-[#F0DDCD]">
                                <td className="p-4 font-semibold">{item.name}</td>
                                <td className="p-4">{item.category}</td>
                                <td className="p-4">৳{item.price}</td>
                                <td className="p-4">{item.status}</td>
                                <td className="space-x-2 p-4">
                                    {item.status !== "Approved" && (
                                        <button
                                            onClick={() => updateStatus(item._id, "Approved")}
                                            className="rounded-lg bg-green-600 px-3 py-2 text-white"
                                        >
                                            Approve
                                        </button>
                                    )}

                                    {item.status !== "Rejected" && (
                                        <button
                                            onClick={() => updateStatus(item._id, "Rejected")}
                                            className="rounded-lg bg-orange-600 px-3 py-2 text-white"
                                        >
                                            Reject
                                        </button>
                                    )}

                                    <button
                                        onClick={() => deleteItem(item._id)}
                                        className="rounded-lg bg-red-600 px-3 py-2 text-white"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredItems.length === 0 && (
                    <p className="p-8 text-center text-[#80675B]">
                        No menu items found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default MenuPage;