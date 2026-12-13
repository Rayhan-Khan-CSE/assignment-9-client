
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Pizza } from "lucide-react";

const Banner = () => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            className="relative flex min-h-150 items-center overflow-hidden bg-cover bg-center bg-no-repeat md:min-h-175"
            style={{
                backgroundImage: "url('/images/pizza-banner.jpg')",
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Banner Content */}
            <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 md:px-8">

                <motion.div
                    initial={{
                        opacity: 0,
                        x: shouldReduceMotion ? 0 : -50,
                    }}
                    animate={{
                        opacity: 1,
                        x: 0,
                    }}
                    transition={{
                        duration: shouldReduceMotion ? 0 : 0.8,
                        ease: "easeOut",
                    }}
                    className="max-w-3xl text-center md:text-left"
                >
                    {/* Small Badge */}
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                        <Pizza size={18} className="text-[#F07818]" />
                        Freshly Baked, Just for You
                    </div>

                    {/* Heading */}
                    <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-7xl">
                        Hot & Fresh Pizza
                        <span className="mt-2 block text-[#F07818]">
                            Delivered to Your Door
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/85 md:mx-0 md:text-lg">
                        Discover delicious pizzas from local pizza shops.
                        Choose your favorite flavors, place your order, and
                        enjoy fresh pizza delivered right to your doorstep.
                    </p>

                    {/* CTA Button */}
                    <div className="mt-9 flex justify-center md:justify-start">
                        <motion.div
                            whileHover={shouldReduceMotion ? {} : {
                                scale: 1.05,
                                y: -3,
                            }}
                            whileTap={shouldReduceMotion ? {} : {
                                scale: 0.96,
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            <Link
                                href="/menu"
                                className="group inline-flex items-center gap-3 rounded-xl bg-[#C62828] px-7 py-4 font-bold text-white shadow-lg shadow-black/20 transition-colors hover:bg-[#8B1E1E]"
                            >
                                Explore Pizza Menu

                                <ArrowRight
                                    size={20}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Tagline */}
                    <p className="mt-6 text-sm font-medium text-white/90">
                        Fresh Taste, Happy Moments ❤️
                    </p>
                </motion.div>

            </div>
        </section>
    );
};

export default Banner;
