
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";
import Image from "next/image";
import Link from "next/link";
import {
    Plus,
    Trash2,
    Pencil,
    RefreshCw,
} from "lucide-react";

const MenuItemsPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadItems = async () => {
        try {
            const result = await apiFetch("/vendor/menu-items");

            if (result.success) {
                setItems(result.data);
            }
        } catch (error) {
            console.error("Failed to load menu items:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let ignore = false;

        const fetchItems = async () => {
            try {
                const result = await apiFetch("/vendor/menu-items");

                if (!ignore && result.success) {
                    setItems(result.data);
                }
            } catch (error) {
                console.error("Failed to load menu items:", error);
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchItems();

        return () => {
            ignore = true;
        };
    }, []);

    const deleteItem = async (id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) {
            return;
        }

        try {
            await apiFetch(`/vendor/menu-items/${id}`, {
                method: "DELETE",
            });

            toast.success("Menu item deleted!");

            loadItems();
        } catch (error) {
            toast.error(error.message);
        }
    };

    const toggleAvailability = async (item) => {
        try {
            await apiFetch(
                `/vendor/menu-items/${item._id}/availability`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        isAvailable: !item.isAvailable,
                    }),
                }
            );

            toast.success("Availability updated!");

            loadItems();
        } catch (error) {
            toast.error(error.message);
        }
    };

    const editItem = async (item) => {
        const name = window.prompt(
            "Enter item name:",
            item.name
        );

        if (name === null || !name.trim()) return;

        const priceInput = window.prompt(
            "Enter item price:",
            String(item.price)
        );

        if (priceInput === null) return;

        const price = Number(priceInput);

        if (!Number.isFinite(price) || price <= 0) {
            toast.error("Enter a valid price!");
            return;
        }

        try {
            await apiFetch(`/vendor/menu-items/${item._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    price,
                    category: item.category,
                    description: item.description,
                    location: item.location,
                }),
            });

            toast.success("Menu item updated!");

            loadItems();
        } catch (error) {
            toast.error(error.message);
        }
    };

    const statusStyle = {
        Pending: "bg-yellow-100 text-yellow-700",
        Approved: "bg-green-100 text-green-700",
        Rejected: "bg-red-100 text-red-700",
    };

    if (loading) {
        return <p>Loading menu items...</p>;
    }

    return (
        <div className="space-y-6">

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h2 className="text-2xl font-black text-[#8B1E1E]">
                        My Menu Items
                    </h2>

                    <p className="mt-2 text-sm text-[#80675B]">
                        Manage your uploaded menu items.
                    </p>
                </div>

                <Link
                    href="/dashboard/vendor/menu/add"
                    className="flex items-center gap-2 rounded-xl bg-[#C62828] px-4 py-3 text-sm font-bold text-white hover:bg-[#8B1E1E]"
                >
                    <Plus size={18} />
                    Add Menu Item
                </Link>

            </div>

            {items.length === 0 ? (
                <div className="rounded-2xl border border-[#F0DDCD] bg-white p-10 text-center">
                    <p className="text-[#80675B]">
                        You have not added any menu items yet.
                    </p>
                </div>
            ) : (

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                    {items.map((item) => (

                        <div
                            key={item._id}
                            className="overflow-hidden rounded-2xl border border-[#F0DDCD] bg-white shadow-sm"
                        >

                            <div className="relative h-48 bg-[#FCE9DC]">

                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />

                            </div>

                            <div className="space-y-3 p-5">

                                <div className="flex items-center justify-between gap-2">

                                    <h3 className="font-bold text-[#8B1E1E]">
                                        {item.name}
                                    </h3>

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyle[item.status] ||
                                            "bg-gray-100 text-gray-600"
                                            }`}
                                    >
                                        {item.status}
                                    </span>

                                </div>

                                <p className="text-sm text-[#80675B]">
                                    {item.category}
                                </p>

                                <p className="text-lg font-black text-[#C62828]">
                                    ৳{item.price}
                                </p>

                                <p className="text-xs text-[#80675B]">
                                    {item.location}
                                </p>

                                {item.status === "Approved" && (

                                    <button
                                        onClick={() =>
                                            toggleAvailability(item)
                                        }
                                        className="w-full rounded-lg border border-[#EAD7C7] py-2 text-sm font-bold text-[#8B1E1E]"
                                    >
                                        {item.isAvailable
                                            ? "Make Unavailable"
                                            : "Make Available"}
                                    </button>

                                )}

                                <div className="flex gap-3">

                                    <button
                                        onClick={() => editItem(item)}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#FFF9F2] py-2 text-sm font-bold text-[#8B1E1E]"
                                    >
                                        <Pencil size={16} />
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteItem(item._id)}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2 text-sm font-bold text-red-600"
                                    >
                                        <Trash2 size={16} />
                                        Delete
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
};

export default MenuItemsPage;
