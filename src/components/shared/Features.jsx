
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    MapPin,
    Store,
    ArrowRight,
    Pizza,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

const FeaturedMenuItems = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        const fetchFeaturedItems = async () => {
            try {
                const result = await apiFetch("/menuItems");

                if (!ignore) {
                    setItems(Array.isArray(result) ? result : []);
                }
            } catch (error) {
                console.error("Featured menu error:", error);

                if (!ignore) {
                    setError(
                        "Unable to load featured pizzas. Please try again later."
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchFeaturedItems();

        return () => {
            ignore = true;
        };
    }, []);

    return (
        <section className="bg-[#FFF9F2] px-5 py-16 md:px-8 md:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#F0DDCD] bg-[#FFFCF8] px-5 py-2 text-sm font-semibold text-[#C62828]">
                        Our Special Selection
                    </span>

                    <h2 className="text-3xl font-extrabold text-[#8B1E1E] sm:text-4xl lg:text-5xl">
                        Featured{" "}
                        <span className="text-[#F07818]">
                            Menu Items
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-[#765B50] md:text-lg">
                        Explore delicious pizzas from our local vendors.
                        Find your favorite flavor and enjoy every bite.
                    </p>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                            size={48}
                            className="mx-auto mb-4 text-[#C62828]"
                        />

                        <h3 className="text-xl font-bold text-[#8B1E1E]">
                            No Featured Pizzas Yet!
                        </h3>

                        <p className="mt-2 text-sm text-[#765B50]">
                            Our delicious pizzas will appear here soon.
                        </p>
                    </div>
                )}

                {/* Menu Cards */}
                {!loading && !error && items.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((item) => (
                                <div
                                    key={item._id}
                                    className="group overflow-hidden rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B1E1E]/10"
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
                                            <h3 className="text-xl font-bold text-[#8B1E1E] transition-colors group-hover:text-[#C62828]">
                                                {item.name}
                                            </h3>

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

                                        {/* Vendor Information */}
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

                                        {/* View Details Button */}
                                        <Link
                                            href={`/menu/${item._id}`}
                                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#8B1E1E]"
                                        >
                                            View Details
                                            <ArrowRight size={18} />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* View All Menu */}
                        <div className="mt-12 text-center">
                            <Link
                                href="/menu"
                                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#C62828] px-7 py-3 font-bold text-[#C62828] transition-all duration-300 hover:bg-[#C62828] hover:text-white"
                            >
                                Explore All Pizzas
                                <ArrowRight size={19} />
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

export default FeaturedMenuItems;
