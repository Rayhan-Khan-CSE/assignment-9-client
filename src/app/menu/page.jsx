
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
    MapPin,
    Store,
    ArrowRight,
    Pizza,
    Search,
    X,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

const categories = [
    "All",
    "Classic Pizzas",
    "Vegetarian Pizzas",
    "Meat Lovers",
    "Specialty / Gourmet Pizzas",
    "Sides & Appetizers",
    "Beverages & Desserts",
];

const MenuContent = () => {
    const searchParams = useSearchParams();

    const selectedCategory = searchParams.get("category") || "";

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("");

    // Fetch menu items with search, category and sorting
    useEffect(() => {
        let ignore = false;

        const fetchMenuItems = async () => {
            try {
                setLoading(true);
                setError("");

                const params = new URLSearchParams();

                if (searchTerm.trim()) {
                    params.set("search", searchTerm.trim());
                }

                if (selectedCategory) {
                    params.set("category", selectedCategory);
                }

                if (sortOrder) {
                    params.set("sort", sortOrder);
                }

                const query = params.toString();

                const result = await apiFetch(
                    `/menuItems${query ? `?${query}` : ""}`
                );

                if (!ignore) {
                    setItems(Array.isArray(result) ? result : []);
                }
            } catch (error) {
                console.error("Menu fetch error:", error);

                if (!ignore) {
                    setError(
                        "Unable to load menu items. Please try again later."
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchMenuItems();

        return () => {
            ignore = true;
        };
    }, [searchTerm, selectedCategory, sortOrder]);

    return (
        <section className="min-h-screen bg-[#FFF9F2] px-5 py-16 md:px-8 md:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <div className="mb-10 text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#F0DDCD] bg-[#FFFCF8] px-5 py-2 text-sm font-semibold text-[#C62828]">
                        Explore Our Delicious Menu
                    </span>

                    <h1 className="text-3xl font-extrabold text-[#8B1E1E] sm:text-4xl lg:text-5xl">
                        {selectedCategory ? (
                            selectedCategory
                        ) : (
                            <>
                                All Menu{" "}
                                <span className="text-[#F07818]">
                                    Items
                                </span>
                            </>
                        )}
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#765B50] md:text-lg">
                        Discover delicious food from our trusted local vendors.
                        Choose your favorite and enjoy every bite.
                    </p>

                    {selectedCategory && (
                        <Link
                            href="/menu"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-[#C62828] px-6 py-2.5 font-semibold text-[#C62828] transition-colors hover:bg-[#C62828] hover:text-white"
                        >
                            <Pizza size={18} />
                            View All Menu
                        </Link>
                    )}
                </div>

                {/* Advanced Search */}
                <div className="mb-6">
                    <div className="flex items-center gap-3 rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] px-4 py-3 shadow-sm transition-all focus-within:border-[#C62828] focus-within:ring-2 focus-within:ring-[#C62828]/10">
                        <Search
                            size={20}
                            className="shrink-0 text-[#80675B]"
                        />

                        <input
                            type="text"
                            placeholder="Search pizzas, categories, vendors or locations..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-transparent text-sm text-[#3D2924] outline-none placeholder:text-[#A18B7D]"
                        />

                        {searchTerm && (
                            <button
                                type="button"
                                onClick={() => setSearchTerm("")}
                                className="shrink-0 text-[#80675B] transition-colors hover:text-[#C62828]"
                                aria-label="Clear search"
                            >
                                <X size={19} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Price Sorting */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                    <label
                        htmlFor="priceSort"
                        className="font-semibold text-[#8B1E1E]"
                    >
                        Sort by Price:
                    </label>

                    <select
                        id="priceSort"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] px-5 py-3 text-sm font-semibold text-[#765B50] outline-none focus:border-[#C62828]"
                    >
                        <option value="">Default Sorting</option>
                        <option value="low">Price: Low to High</option>
                        <option value="high">Price: High to Low</option>
                    </select>
                </div>

                {/* Category Filter */}
                <div className="mb-10 flex flex-wrap items-center gap-3">
                    {categories.map((category) => {
                        const isActive =
                            category === "All"
                                ? !selectedCategory
                                : selectedCategory.toLowerCase() ===
                                  category.toLowerCase();

                        return (
                            <Link
                                key={category}
                                href={
                                    category === "All"
                                        ? "/menu"
                                        : `/menu?category=${encodeURIComponent(category)}`
                                }
                                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                                    isActive
                                        ? "border-[#8B1E1E] bg-[#8B1E1E] text-white shadow-md"
                                        : "border-[#EAD7C7] bg-[#FFFCF8] text-[#765B50] hover:border-[#C62828] hover:bg-[#FCE9DC] hover:text-[#C62828]"
                                }`}
                            >
                                {category}
                            </Link>
                        );
                    })}
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div
                                key={item}
                                className="h-95 animate-pulse rounded-2xl bg-[#FCE9DC]"
                            />
                        ))}
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <p className="py-10 text-center text-red-600">
                        {error}
                    </p>
                )}

                {/* Empty State */}
                {!loading && !error && items.length === 0 && (
                    <div className="rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] px-5 py-12 text-center">
                        <Pizza
                            size={50}
                            className="mx-auto mb-4 text-[#C62828]"
                        />

                        <h2 className="text-xl font-bold text-[#8B1E1E]">
                            No Menu Items Found!
                        </h2>

                        <p className="mt-2 text-sm text-[#765B50]">
                            No results found. Try another search or category.
                        </p>

                        <button
                            onClick={() => {
                                setSearchTerm("");
                                setSortOrder("");
                            }}
                            className="mt-5 rounded-xl border border-[#C62828] px-5 py-2 font-semibold text-[#C62828] hover:bg-[#FCE9DC]"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}

                {/* Menu Cards */}
                {!loading && !error && items.length > 0 && (
                    <>
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                            <p className="text-sm font-medium text-[#765B50]">
                                {items.length} delicious finds
                            </p>

                            <p className="text-xs text-[#A18B7D]">
                                Made by our trusted local vendors
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((item) => (
                                <div
                                    key={item._id}
                                    className={`group overflow-hidden rounded-2xl border bg-[#FFFCF8] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B1E1E]/10 ${
                                        item.isPremium
                                            ? "border-[#F07818]"
                                            : "border-[#F0DDCD]"
                                    }`}
                                >
                                    {/* Pizza Image */}
                                    <div className="relative h-56 overflow-hidden bg-[#FCE9DC]">
                                        {item.image ? (
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                unoptimized
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <Pizza
                                                    size={55}
                                                    className="text-[#C62828]"
                                                />
                                            </div>
                                        )}

                                        <span className="absolute left-4 top-4 rounded-full bg-[#C62828] px-4 py-2 text-xs font-semibold text-white shadow-md">
                                            {item.category}
                                        </span>
                                    </div>

                                    {/* Card Content */}
                                    <div className="p-5">
                                        <div className="mb-3 flex items-start justify-between gap-3">
                                            <h2 className="text-xl font-bold text-[#8B1E1E] transition-colors group-hover:text-[#C62828]">
                                                {item.name}
                                            </h2>

                                            <p className="shrink-0 text-lg font-extrabold text-[#F07818]">
                                                ৳{Number(item.price).toFixed(2)}
                                            </p>
                                        </div>

                                        {/* Location */}
                                        <div className="mb-3 flex items-center gap-2 text-sm text-[#765B50]">
                                            <MapPin
                                                size={17}
                                                className="shrink-0 text-[#C62828]"
                                            />
                                            <span>{item.location}</span>
                                        </div>

                                        {/* Vendor */}
                                        <div className="mb-5 flex items-center gap-2 border-t border-[#F0DDCD] pt-4 text-sm text-[#765B50]">
                                            <Store
                                                size={17}
                                                className="shrink-0 text-[#C62828]"
                                            />

                                            <span>
                                                By{" "}
                                                <span className="font-semibold text-[#8B1E1E]">
                                                    {item.vendorName}
                                                </span>
                                            </span>
                                        </div>

                                        {/* View Details */}
                                        <Link
                                            href={`/menu/${item._id}`}
                                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 py-3 font-semibold text-white transition-colors duration-300 hover:bg-[#8B1E1E]"
                                        >
                                            View Details
                                            <ArrowRight size={18} />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

const MenuPage = () => {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen animate-pulse bg-[#FFF9F2]" />
            }
        >
            <MenuContent />
        </Suspense>
    );
};

export default MenuPage;
