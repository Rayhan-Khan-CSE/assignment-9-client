
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";
import { ArrowLeft, Pizza } from "lucide-react";
import Link from "next/link";

const AddMenuItemPage = () => {
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        try {
            setLoading(true);

            await apiFetch("/vendor/menu-items", {
                method: "POST",
                body: formData,
            });

            toast.success(
                "Menu item submitted for admin approval!"
            );

            router.push("/dashboard/vendor/menu");

            router.refresh();

        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-[#EAD7C7] bg-white px-4 py-3 text-sm outline-none focus:border-[#C62828] focus:ring-4 focus:ring-[#C62828]/10";

    return (
        <div className="mx-auto max-w-3xl space-y-6">

            <Link
                href="/dashboard/vendor/menu"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B1E1E]"
            >
                <ArrowLeft size={17} />
                Back to Menu Items
            </Link>

            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E]">
                    Add New Menu Item
                </h2>

                <p className="mt-2 text-sm text-[#80675B]">
                    Add your delicious pizza to the PizzaHub menu.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl border border-[#F0DDCD] bg-white p-5 shadow-sm sm:p-7"
            >

                <div className="flex items-center gap-3 rounded-xl bg-[#FFF9F2] p-4">
                    <Pizza className="text-[#C62828]" size={28} />
                    <div>
                        <h3 className="font-bold text-[#8B1E1E]">
                            Menu Item Information
                        </h3>
                        <p className="text-xs text-[#80675B]">
                            Fill in all required information.
                        </p>
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                        Item Name *
                    </label>

                    <input
                        name="name"
                        required
                        placeholder="Example: Chicken Cheese Pizza"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                        Category *
                    </label>

                    <select
                        name="category"
                        required
                        defaultValue=""
                        className={inputClass}
                    >
                        <option value="" disabled>
                            Select category
                        </option>

                        <option value="Classic Pizzas">Classic Pizzas</option>
                        <option value="Vegetarian Pizzas">Vegetarian Pizzas</option>
                        <option value="Meat Lovers">Meat Lovers</option>
                        <option value="Specialty / Gourmet Pizzas">Specialty / Gourmet Pizzas</option>
                        <option value="Sides & Appetizers">Sides & Appetizers</option>
                        <option value="Beverages & Desserts">Beverages & Desserts</option>
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                        Description *
                    </label>

                    <textarea
                        name="description"
                        required
                        rows={4}
                        placeholder="Describe your food item..."
                        className={inputClass}
                    />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    <div>
                        <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                            Price (BDT) *
                        </label>

                        <input
                            name="price"
                            type="number"
                            min="1"
                            step="0.01"
                            required
                            placeholder="500"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                            Location *
                        </label>

                        <input
                            name="location"
                            required
                            placeholder="Example: Dhanmondi, Dhaka"
                            className={inputClass}
                        />
                    </div>

                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                        Item Image *
                    </label>

                    <input
                        name="image"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        required
                        className={inputClass}
                    />

                    <p className="mt-2 text-xs text-[#80675B]">
                        JPG, PNG or WEBP. Maximum 5 MB.
                        Image will be uploaded to ImgBB.
                    </p>
                </div>

                <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                    <p className="text-sm font-bold text-[#8B1E1E]">
                        Admin Approval Required
                    </p>

                    <p className="mt-1 text-xs leading-6 text-[#80675B]">
                        Your menu item will remain Pending until an admin approves it.
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-[#C62828] px-5 py-3 font-bold text-white transition hover:bg-[#8B1E1E] disabled:opacity-60"
                >
                    {loading ? "Submitting..." : "Submit Menu Item"}
                </button>

            </form>
        </div>
    );
};

export default AddMenuItemPage;
