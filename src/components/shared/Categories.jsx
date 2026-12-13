
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pizza } from "lucide-react";
import { apiFetch } from "@/lib/api";

// Pizza Categories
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

    // Fetch approved and available menu items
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

    // Count menu items in each category
    const getCategoryCount = (categoryName) => {
        return items.filter(
            (item) =>
                item.category?.trim().toLowerCase() ===
                categoryName.toLowerCase()
        ).length;
    };

    return (
        <section className="bg-[#FFFCF8] px-5 py-16 md:px-8 md:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#F0DDCD] bg-[#FFF9F2] px-5 py-2 text-sm font-semibold text-[#C62828]">
                        Explore Our Menu
                    </span>

                    <h2 className="text-3xl font-extrabold text-[#8B1E1E] sm:text-4xl lg:text-5xl">
                        Pizza{" "}
                        <span className="text-[#F07818]">
                            Categories
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-[#765B50] md:text-lg">
                        Explore a variety of delicious pizzas, sides,
                        beverages and desserts from our local vendors.
                    </p>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div
                                key={item}
                                className="h-56 animate-pulse rounded-2xl bg-[#FCE9DC]"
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

                {/* Category Cards */}
                {!loading && !error && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {categories.map((category) => {
                            const count = getCategoryCount(category.name);

                            return (
                                <Link
                                    key={category.name}
                                    href={`/menu?category=${encodeURIComponent(category.name)}`}
                                    className="group"
                                >
                                    <div className={`flex h-full min-h-56 flex-col justify-between rounded-2xl border border-[#F0DDCD] bg-linear-to-br ${category.color} p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E8B99D] hover:shadow-xl hover:shadow-[#8B1E1E]/10`}>

                                        {/* Icon and Count */}
                                        <div className="flex items-start justify-between">
                                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 text-4xl shadow-sm transition-transform duration-300 group-hover:scale-110">
                                                {category.icon}
                                            </div>

                                            <span className="rounded-full border border-white/80 bg-white/80 px-3 py-1 text-xs font-bold text-[#8B1E1E]">
                                                {count} Items
                                            </span>
                                        </div>

                                        {/* Category Information */}
                                        <div className="mt-6">
                                            <h3 className="text-xl font-bold text-[#8B1E1E] transition-colors group-hover:text-[#C62828] sm:text-2xl">
                                                {category.name}
                                            </h3>

                                            <p className="mt-2 text-sm leading-6 text-[#765B50]">
                                                {category.description}
                                            </p>

                                            <div className="mt-5 flex items-center gap-2 font-semibold text-[#C62828]">
                                                Explore Category
                                                <ArrowRight
                                                    size={18}
                                                    className="transition-transform duration-300 group-hover:translate-x-2"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}

                    </div>
                )}

                {/* View All Menu */}
                {!loading && !error && (
                    <div className="mt-12 text-center">
                        <Link
                            href="/menu"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#C62828] px-7 py-3 font-bold text-white transition-colors duration-300 hover:bg-[#8B1E1E]"
                        >
                            <Pizza size={19} />
                            View All Menu Items
                            <ArrowRight size={19} />
                        </Link>
                    </div>
                )}

            </div>
        </section>
    );
};

export default PizzaCategories;
