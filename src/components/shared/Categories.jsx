
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pizza } from "lucide-react";
import { apiFetch } from "@/lib/api";
const categories = [
    {
        name: "Classic Pizzas",
        icon: "🍕",
        description: "Enjoy timeless pizza flavors.",
        color: "from-red-100 to-orange-50",
    },
    {
        name: "Vegetarian Pizzas",
        icon: "🥦",
        description: "Fresh vegetables in every bite.",
        color: "from-green-100 to-lime-50",
    },
    {
        name: "Meat Lovers",
        icon: "🍗",
        description: "A delicious treat for meat lovers.",
        color: "from-orange-100 to-amber-50",
    },
    {
        name: "Specialty / Gourmet Pizzas",
        icon: "🧀",
        description: "Discover our special pizza creations.",
        color: "from-yellow-100 to-orange-50",
    },
    {
        name: "Sides & Appetizers",
        icon: "🍟",
        description: "Perfect sides for your pizza.",
        color: "from-amber-100 to-yellow-50",
    },
    {
        name: "Beverages & Desserts",
        icon: "🥤",
        description: "Complete your meal with something sweet.",
        color: "from-pink-100 to-orange-50",
    },
];
const PizzaCategories = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        let ignore = false;
        const fetchCategories = async () => {
            try {
                const result = await apiFetch("/menuItems");

                if (!ignore) {
                    setItems(Array.isArray(result) ? result : []);
                }
            } catch (error) {
                console.error("Category fetch error:", error);

                if (!ignore) {
                    setError("Unable to load pizza categories. Please try again later.");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };
        fetchCategories();
        return () => {
            ignore = true;
        };
    }, []);
    const getCategoryCount = (categoryName) => {
        return items.filter(
            (item) =>
                item.category?.trim().toLowerCase() ===
                categoryName.toLowerCase()
        ).length;
    };
    return (
        <section className="w-full min-w-0 bg-white px-4 py-8 sm:px-5 sm:py-10 md:px-8 md:py-12 lg:py-16">
            <div className="mx-auto w-full max-w-7xl min-w-0">
                <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
                    <span className="mb-4 inline-block rounded-full border border-[#F0DDCD] bg-[#FFF9F2] px-4 py-2 text-xs font-semibold text-[#C62828] sm:px-5 sm:text-sm">
                        Explore Our Menu
                    </span>
                    <h2 className="text-3xl font-extrabold text-[#8B1E1E] sm:text-4xl lg:text-5xl">
                        Pizza{" "}
                        <span className="text-[#F07818]">
                            Categories
                        </span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#765B50] sm:mt-5 sm:text-base sm:leading-8 md:text-lg">
                        Explore a variety of delicious pizzas, sides,
                        beverages and desserts from our local vendors.
                    </p>
                </div>
                {loading && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div
                                key={item}
                                className="h-56 min-w-0 animate-pulse rounded-2xl bg-[#FCE9DC]"
                            />
                        ))}
                    </div>
                )}
                {!loading && error && (
                    <p className="wrap-break-words py-10 text-center text-sm text-red-600 sm:text-base">
                        {error}
                    </p>
                )}
                {!loading && !error && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                        {categories.map((category) => {
                            const count = getCategoryCount(category.name);
                            return (
                                <Link
                                    key={category.name}
                                    href={`/menu?category=${encodeURIComponent(category.name)}`}
                                    className="group min-w-0"
                                >
                                    <div
                                        className={`flex h-full min-h-56 min-w-0 flex-col justify-between rounded-2xl border border-[#F0DDCD] bg-linear-to-br ${category.color} p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E8B99D] hover:shadow-xl hover:shadow-[#8B1E1E]/10 sm:p-6`}
                                    >
                                        <div className="flex min-w-0 items-start justify-between gap-3">
                                            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/80 text-3xl shadow-sm transition-transform duration-300 group-hover:scale-110 sm:size-16 sm:text-4xl">
                                                {category.icon}
                                            </div>
                                            <span className="shrink-0 rounded-full border border-white/80 bg-white/80 px-2.5 py-1 text-xs font-bold text-[#8B1E1E] sm:px-3">
                                                {count} Items
                                            </span>
                                        </div>
                                        <div className="mt-6 min-w-0">
                                            <h3 className="wrap-break-words text-lg font-bold text-[#8B1E1E] transition-colors group-hover:text-[#C62828] sm:text-xl lg:text-2xl">
                                                {category.name}
                                            </h3>
                                            <p className="mt-2 text-sm leading-6 text-[#765B50]">
                                                {category.description}
                                            </p>
                                            <div className="mt-5 flex flex-wrap items-center gap-2 font-semibold text-[#C62828]">
                                                <span>Explore Category</span>
                                                <ArrowRight
                                                    size={18}
                                                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-2"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}

                    </div>
                )}
                {!loading && !error && (
                    <div className="mt-10 text-center sm:mt-12">
                        <Link
                            href="/menu"
                            className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#8B1E1E] sm:w-auto sm:px-7 sm:text-base"
                        >
                            <Pizza size={19} className="shrink-0" />
                            <span>View All Menu Items</span>
                            <ArrowRight size={19} className="shrink-0" />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};
export default PizzaCategories;
