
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
    Crown,
    Sparkles,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

// ======================================
// MENU CONTENT
// ======================================
const MenuContent = () => {
    const searchParams = useSearchParams();

    const selectedCategory = searchParams.get("category") || "";

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch all approved menu items
    useEffect(() => {
        let ignore = false;

        const fetchMenuItems = async () => {
            try {
                const result = await apiFetch("/menuItems");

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
    }, []);

    // Filter items by selected category
    const filteredItems = selectedCategory
        ? items.filter(
              (item) =>
                  item.category?.trim().toLowerCase() ===
                  selectedCategory.trim().toLowerCase()
          )
        : items;

    return (
        <section className="min-h-screen bg-[#FFF9F2] px-5 py-16 md:px-8 md:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <div className="mb-12 text-center">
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

                    {/* View All Menu */}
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
                {!loading && !error && filteredItems.length === 0 && (
                    <div className="rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] px-5 py-12 text-center">
                        <Pizza
                            size={50}
                            className="mx-auto mb-4 text-[#C62828]"
                        />

                        <h2 className="text-xl font-bold text-[#8B1E1E]">
                            No Menu Items Found!
                        </h2>

                        <p className="mt-2 text-sm text-[#765B50]">
                            {selectedCategory
                                ? `No items are currently available in ${selectedCategory}.`
                                : "No menu items are currently available."}
                        </p>

                        {selectedCategory && (
                            <Link
                                href="/menu"
                                className="mt-5 inline-block font-semibold text-[#C62828] hover:text-[#8B1E1E]"
                            >
                                Explore All Menu Items
                            </Link>
                        )}
                    </div>
                )}

                {/* Menu Cards */}
                {!loading && !error && filteredItems.length > 0 && (
                    <>
                        <p className="mb-6 text-sm font-medium text-[#765B50]">
                            Showing {filteredItems.length} menu items
                        </p>

                        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredItems.map((item) => (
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

                                        {/* Category Badge */}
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

// ======================================
// SUSPENSE WRAPPER
// ======================================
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
