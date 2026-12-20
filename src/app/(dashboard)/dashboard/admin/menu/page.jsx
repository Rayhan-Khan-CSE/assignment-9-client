
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";
import { Search, X } from "lucide-react";

const MenuPage = () => {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [loading, setLoading] = useState(true);

    // Fetch menu items with Search and Status Filter
    useEffect(() => {
        let ignore = false;

        const loadItems = async () => {
            try {
                setLoading(true);

                const params = new URLSearchParams();

                if (search.trim()) {
                    params.set("search", search.trim());
                }

                if (status !== "all") {
                    params.set("status", status);
                }

                const query = params.toString();

                const result = await apiFetch(
                    `/admin/menu-items${query ? `?${query}` : ""}`
                );

                if (!ignore) {
                    setItems(result.data || []);
                }
            } catch (error) {
                if (!ignore) {
                    toast.error(error.message || "Failed to load menu items!");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadItems();

        return () => {
            ignore = true;
        };
    }, [search, status]);

    // Approve or Reject Menu Item
    const updateStatus = async (id, newStatus) => {
        try {
            await apiFetch(`/admin/menu-items/${id}/status`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    status: newStatus,
                }),
            });

            toast.success(`Item ${newStatus.toLowerCase()}!`);

            // Update the item without reloading the page
            setItems((previousItems) =>
                previousItems.map((item) =>
                    item._id === id
                        ? {
                              ...item,
                              status: newStatus,
                              ...(newStatus === "Rejected" && {
                                  isAvailable: false,
                              }),
                          }
                        : item
                )
            );
        } catch (error) {
            toast.error(error.message);
        }
    };

    // Delete Menu Item
    const deleteItem = async (id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) {
            return;
        }

        try {
            await apiFetch(`/admin/menu-items/${id}`, {
                method: "DELETE",
            });

            toast.success("Menu item deleted!");

            // Remove deleted item from the page
            setItems((previousItems) =>
                previousItems.filter((item) => item._id !== id)
            );
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E]">
                    Manage Menu Items
                </h2>

                <p className="mt-2 text-sm text-[#80675B]">
                    Review and manage all submitted menu items.
                </p>
            </div>

            {/* Advanced Search and Filter */}
            <div className="flex flex-col gap-3 sm:flex-row">

                {/* Search Input */}
                <div className="flex h-11 flex-1 items-center gap-3 rounded-xl border border-[#EAD7C7] bg-white px-4 focus-within:border-[#C62828]">
                    <Search size={19} className="text-[#80675B]" />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search item, category, vendor or location..."
                        className="w-full bg-transparent outline-none"
                    />

                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            aria-label="Clear search"
                        >
                            <X size={18} className="text-[#80675B]" />
                        </button>
                    )}
                </div>

                {/* Status Filter */}
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="h-11 rounded-xl border border-[#EAD7C7] bg-white px-4 outline-none focus:border-[#C62828]"
                >
                    <option value="all">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>

            {/* Result Count */}
            <p className="text-sm font-medium text-[#80675B]">
                {items.length} menu items found
            </p>

            {/* Loading */}
            {loading && (
                <div className="rounded-xl bg-white p-8 text-center">
                    <p className="font-semibold text-[#8B1E1E]">
                        Loading menu items...
                    </p>
                </div>
            )}

            {/* Menu Table */}
            {!loading && (
                <div className="overflow-x-auto rounded-2xl border border-[#F0DDCD] bg-white">

                    <table className="w-full text-left text-sm">

                        <thead className="bg-[#FFF9F2] text-[#8B1E1E]">
                            <tr>
                                <th className="p-4">Item Name</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Vendor</th>
                                <th className="p-4">Location</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {items.map((item) => (
                                <tr
                                    key={item._id}
                                    className="border-t border-[#F0DDCD]"
                                >
                                    <td className="p-4 font-semibold">
                                        {item.name}
                                    </td>

                                    <td className="p-4">
                                        {item.category}
                                    </td>

                                    <td className="p-4">
                                        {item.vendorName || "N/A"}
                                    </td>

                                    <td className="p-4">
                                        {item.location || "N/A"}
                                    </td>

                                    <td className="p-4">
                                        ৳{item.price}
                                    </td>

                                    <td className="p-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                item.status === "Approved"
                                                    ? "bg-green-100 text-green-700"
                                                    : item.status === "Rejected"
                                                      ? "bg-red-100 text-red-700"
                                                      : "bg-yellow-100 text-yellow-700"
                                            }`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>

                                    <td className="space-x-2 p-4">

                                        {item.status !== "Approved" && (
                                            <button
                                                onClick={() =>
                                                    updateStatus(
                                                        item._id,
                                                        "Approved"
                                                    )
                                                }
                                                className="rounded-lg bg-green-600 px-3 py-2 text-white"
                                            >
                                                Approve
                                            </button>
                                        )}

                                        {item.status !== "Rejected" && (
                                            <button
                                                onClick={() =>
                                                    updateStatus(
                                                        item._id,
                                                        "Rejected"
                                                    )
                                                }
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

                    {/* Empty State */}
                    {items.length === 0 && (
                        <p className="p-8 text-center text-[#80675B]">
                            No menu items found. Try another search or filter.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default MenuPage;
