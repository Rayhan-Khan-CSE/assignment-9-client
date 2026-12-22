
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
                    setItems(
                        Array.isArray(result)
                            ? result
                                .filter((item) => item.status === "Approved")
                                .slice(0, 6)
                            : []
                    );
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
        <section className="w-full min-w-0 bg-white px-4 py-8 sm:px-5 sm:py-10 md:px-8 md:py-12 lg:py-16">
            <div className="mx-auto w-full max-w-7xl min-w-0">
                <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
                    <span className="mb-4 inline-block rounded-full border border-[#F0DDCD] bg-[#FFFCF8] px-4 py-2 text-xs font-semibold text-[#C62828] sm:px-5 sm:text-sm">
                        Our Special Selection
                    </span>
                    <h2 className="text-3xl font-extrabold text-[#8B1E1E] sm:text-4xl lg:text-5xl">
                        Featured{" "}
                        <span className="text-[#F07818]">
                            Menu Items
                        </span>
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#765B50] sm:mt-5 sm:text-base sm:leading-8 md:text-lg">
                        Explore delicious pizzas from our local vendors.
                        Find your favorite flavor and enjoy every bite.
                    </p>
                </div>
                {loading && (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div
                                key={item}
                                className="h-80 min-w-0 animate-pulse rounded-2xl bg-[#FCE9DC] sm:h-95"
                            />
                        ))}
                    </div>
                )}
                {!loading && error && (
                    <p className="wrap-break-words py-10 text-center text-sm text-red-600 sm:text-base">
                        {error}
                    </p>
                )}
                {!loading && !error && items.length === 0 && (
                    <div className="rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] px-4 py-10 text-center sm:px-5 sm:py-12">
                        <Pizza
                            size={48}
                            className="mx-auto mb-4 text-[#C62828]"
                        />
                        <h3 className="text-lg font-bold text-[#8B1E1E] sm:text-xl">
                            No Featured Pizzas Yet!
                        </h3>
                        <p className="mt-2 text-sm text-[#765B50]">
                            Our delicious pizzas will appear here soon.
                        </p>
                    </div>
                )}
                {!loading && !error && items.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
                            {items.map((item) => (
                                <div
                                    key={item._id}
                                    className="group min-w-0 overflow-hidden rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B1E1E]/10"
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
                                        <span className="absolute left-3 top-3 max-w-[85%] truncate rounded-full bg-[#C62828] px-3 py-2 text-xs font-semibold text-white shadow-md sm:left-4 sm:top-4 sm:px-4">
                                            {item.category}
                                        </span>
                                    </div>
                                    <div className="min-w-0 p-4 sm:p-5">
                                        <div className="mb-3 flex min-w-0 flex-wrap items-start justify-between gap-2">
                                            <h3 className="min-w-0 flex-1 wrap-break-words text-lg font-bold text-[#8B1E1E] transition-colors group-hover:text-[#C62828] sm:text-xl">
                                                {item.name}
                                            </h3>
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
                                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#8B1E1E] sm:text-base"
                                        >
                                            View Details
                                            <ArrowRight size={18} />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-10 text-center sm:mt-12">
                            <Link
                                href="/menu"
                                className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-xl border-2 border-[#C62828] px-5 py-3 text-sm font-bold text-[#C62828] transition-all duration-300 hover:bg-[#C62828] hover:text-white sm:w-auto sm:px-7 sm:text-base"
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
