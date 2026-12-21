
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
        <section className="min-h-screen min-w-0 bg-white px-3 py-10 sm:px-5 sm:py-16 md:px-8 md:py-20">
            <div className="mx-auto max-w-7xl min-w-0">
                <div className="mb-8 text-center sm:mb-10">
                    <span className="mb-4 inline-block rounded-full border border-[#F0DDCD] bg-[#FFFCF8] px-4 py-2 text-xs font-semibold text-[#C62828] sm:px-5 sm:text-sm">
                        Explore Our Delicious Menu
                    </span>
                    <h1 className="wrap-break-words text-3xl font-extrabold text-[#8B1E1E] sm:text-4xl lg:text-5xl">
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
                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#765B50] sm:mt-5 sm:text-base sm:leading-8 md:text-lg">
                        Discover delicious food from our trusted local vendors.
                        Choose your favorite and enjoy every bite.
                    </p>
                    {selectedCategory && (
                        <Link
                            href="/menu"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-[#C62828] px-5 py-2.5 font-semibold text-[#C62828] transition-colors hover:bg-[#C62828] hover:text-white sm:px-6"
                        >
                            <Pizza size={18} />
                            View All Menu
                        </Link>
                    )}
                </div>
                <div className="mb-6 min-w-0">
                    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] px-3 py-3 shadow-sm transition-all focus-within:border-[#C62828] focus-within:ring-2 focus-within:ring-[#C62828]/10 sm:px-4">
                        <Search
                            size={20}
                            className="shrink-0 text-[#80675B]"
                        />
                        <input
                            type="text"
                            placeholder="Search pizzas, categories, vendors or locations..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="min-w-0 flex-1 bg-transparent text-sm text-[#3D2924] outline-none placeholder:text-[#A18B7D]"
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
                <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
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
                        className="w-full rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] px-4 py-3 text-sm font-semibold text-[#765B50] outline-none focus:border-[#C62828] sm:w-auto sm:px-5"
                    >
                        <option value="">Default Sorting</option>
                        <option value="low">Price: Low to High</option>
                        <option value="high">Price: High to Low</option>
                    </select>
                </div>
                <div className="mb-8 flex flex-wrap items-center gap-2 sm:mb-10 sm:gap-3">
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
                                className={`rounded-full border px-3 py-2 text-xs font-semibold transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-sm ${isActive
                                        ? "border-[#8B1E1E] bg-[#8B1E1E] text-white shadow-md"
                                        : "border-[#EAD7C7] bg-[#FFFCF8] text-[#765B50] hover:border-[#C62828] hover:bg-[#FCE9DC] hover:text-[#C62828]"
                                    }`}
                            >
                                {category}
                            </Link>
                        );
                    })}
                </div>
                {loading && (
                    <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div
                                key={item}
                                className="h-80 animate-pulse rounded-2xl bg-[#FCE9DC] sm:h-95"
                            />
                        ))}
                    </div>
                )}
                {!loading && error && (
                    <p className="wrap-break-words py-10 text-center text-red-600">
                        {error}
                    </p>
                )}
                {!loading && !error && items.length === 0 && (
                    <div className="rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] px-4 py-10 text-center sm:px-5 sm:py-12">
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
                        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
                            {items.map((item) => (
                                <div
                                    key={item._id}
                                    className={`group min-w-0 overflow-hidden rounded-2xl border bg-[#FFFCF8] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B1E1E]/10 ${item.isPremium
                                            ? "border-[#F07818]"
                                            : "border-[#F0DDCD]"
                                        }`}
                                >
                                    <div className="relative h-52 overflow-hidden bg-[#FCE9DC] sm:h-56">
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
                                        <span className="absolute left-3 top-3 max-w-[90%] rounded-full bg-[#C62828] px-3 py-2 text-xs font-semibold text-white shadow-md sm:left-4 sm:top-4 sm:px-4">
                                            {item.category}
                                        </span>
                                    </div>
                                    <div className="min-w-0 p-4 sm:p-5">
                                        <div className="mb-3 flex min-w-0 flex-wrap items-start justify-between gap-2">
                                            <h2 className="min-w-0 flex-1 wrap-break-words text-lg font-bold text-[#8B1E1E] transition-colors group-hover:text-[#C62828] sm:text-xl">
                                                {item.name}
                                            </h2>
                                            <p className="shrink-0 text-base font-extrabold text-[#F07818] sm:text-lg">
                                                ৳{Number(item.price).toFixed(2)}
                                            </p>
                                        </div>
                                        <div className="mb-3 flex min-w-0 items-start gap-2 text-sm text-[#765B50]">
                                            <MapPin
                                                size={17}
                                                className="mt-0.5 shrink-0 text-[#C62828]"
                                            />
                                            <span className="min-w-0 wrap-break-words">
                                                {item.location}
                                            </span>
                                        </div>
                                        <div className="mb-5 flex min-w-0 items-start gap-2 border-t border-[#F0DDCD] pt-4 text-sm text-[#765B50]">
                                            <Store
                                                size={17}
                                                className="mt-0.5 shrink-0 text-[#C62828]"
                                            />
                                            <span className="min-w-0 wrap-break-words">
                                                By{" "}
                                                <span className="font-semibold text-[#8B1E1E]">
                                                    {item.vendorName}
                                                </span>
                                            </span>
                                        </div>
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
