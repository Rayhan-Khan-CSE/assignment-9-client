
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
    X,
    Loader2,
} from "lucide-react";

const MenuItemsPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // Edit Modal States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [updating, setUpdating] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    // Form Data
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        description: "",
        price: "",
        location: "",
    });

    // Fetch Menu Items
    const loadItems = async () => {
        try {
            const result = await apiFetch("/vendor/menu-items");

            if (result.success) {
                setItems(result.data);
            }
        } catch (error) {
            toast.error(error.message);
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
                if (!ignore) {
                    toast.error(error.message);
                }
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

    // Open Edit Modal
    const openEditModal = (item) => {
        setSelectedItem(item);

        setFormData({
            name: item.name || "",
            category: item.category || "",
            description: item.description || "",
            price: String(item.price || ""),
            location: item.location || "",
        });

        setIsModalOpen(true);
    };

    // Handle Input Change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Update Menu Item
    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!selectedItem) return;

        const price = Number(formData.price);

        if (
            !formData.name.trim() ||
            !formData.category.trim() ||
            !formData.description.trim() ||
            !formData.location.trim() ||
            !Number.isFinite(price) ||
            price <= 0
        ) {
            toast.error("Please provide valid information!");
            return;
        }

        try {
            setUpdating(true);

            const result = await apiFetch(
                `/vendor/menu-items/${selectedItem._id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        ...formData,
                        name: formData.name.trim(),
                        category: formData.category.trim(),
                        description: formData.description.trim(),
                        location: formData.location.trim(),
                        price,
                    }),
                }
            );

            toast.success(
                result.message || "Menu item updated successfully!"
            );

            setIsModalOpen(false);
            setSelectedItem(null);

            await loadItems();

        } catch (error) {
            toast.error(error.message);
        } finally {
            setUpdating(false);
        }
    };

    // Delete Menu Item
    const deleteItem = async (id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) {
            return;
        }

        try {
            await apiFetch(`/vendor/menu-items/${id}`, {
                method: "DELETE",
            });

            toast.success("Menu item deleted!");

            await loadItems();
        } catch (error) {
            toast.error(error.message);
        }
    };

    // Toggle Availability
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

            await loadItems();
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

            {/* Page Header */}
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

            {/* Menu Items */}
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
                            {/* Image */}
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
                                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                                            statusStyle[item.status] ||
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

                                {/* Availability */}
                                {item.status === "Approved" && (
                                    <button
                                        onClick={() => toggleAvailability(item)}
                                        className="w-full rounded-lg border border-[#EAD7C7] py-2 text-sm font-bold text-[#8B1E1E] hover:bg-[#FFF9F2]"
                                    >
                                        {item.isAvailable
                                            ? "Make Unavailable"
                                            : "Make Available"}
                                    </button>
                                )}

                                {/* Edit and Delete */}
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => openEditModal(item)}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#FFF9F2] py-2 text-sm font-bold text-[#8B1E1E] hover:bg-[#FCE9DC]"
                                    >
                                        <Pencil size={16} />
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteItem(item._id)}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2 text-sm font-bold text-red-600 hover:bg-red-100"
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

            {/* Edit Menu Item Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

                        {/* Modal Header */}
                        <div className="sticky top-0 flex items-center justify-between border-b border-[#F0DDCD] bg-white p-5">
                            <div>
                                <h2 className="text-xl font-black text-[#8B1E1E]">
                                    Edit Menu Item
                                </h2>

                                <p className="mt-1 text-sm text-[#80675B]">
                                    Update your menu item information.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                disabled={updating}
                                className="rounded-full p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                            >
                                <X size={22} />
                            </button>
                        </div>

                        {/* Modal Form */}
                        <form
                            onSubmit={handleUpdate}
                            className="space-y-4 p-5"
                        >

                            {/* Item Name */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                                    Item Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-xl border border-[#EAD7C7] px-4 py-3 outline-none focus:border-[#C62828]"
                                    placeholder="Enter item name"
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                                    Category
                                </label>

                                <input
                                    type="text"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-xl border border-[#EAD7C7] px-4 py-3 outline-none focus:border-[#C62828]"
                                    placeholder="Enter category"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    rows={3}
                                    className="w-full resize-none rounded-xl border border-[#EAD7C7] px-4 py-3 outline-none focus:border-[#C62828]"
                                    placeholder="Enter item description"
                                />
                            </div>

                            {/* Price */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                                    Price (৳)
                                </label>

                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    required
                                    min="0.01"
                                    step="0.01"
                                    className="w-full rounded-xl border border-[#EAD7C7] px-4 py-3 outline-none focus:border-[#C62828]"
                                    placeholder="Enter price"
                                />
                            </div>

                            {/* Location */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                                    Location
                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-xl border border-[#EAD7C7] px-4 py-3 outline-none focus:border-[#C62828]"
                                    placeholder="Enter area or city"
                                />
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">

                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    disabled={updating}
                                    className="rounded-xl border border-[#EAD7C7] px-6 py-3 text-sm font-bold text-[#80675B] hover:bg-[#FFF9F2] disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={updating}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-[#C62828] px-6 py-3 text-sm font-bold text-white hover:bg-[#8B1E1E] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {updating ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin" />
                                            Updating...
                                        </>
                                    ) : (
                                        "Update Menu Item"
                                    )}
                                </button>

                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};

export default MenuItemsPage;
