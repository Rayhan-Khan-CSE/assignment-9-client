
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    Store,
    Pizza,
    ClipboardList,
    PackageCheck,
    ArrowRight,
} from "lucide-react";

const steps = [
    {
        id: "01",
        icon: Store,
        title: "Explore Pizza Shops",
        description:
            "Discover local pizza shops and explore their delicious menus in one convenient place.",
    },
    {
        id: "02",
        icon: Pizza,
        title: "Choose Your Favorite",
        description:
            "Browse different pizzas, check their details, and choose the one you love.",
    },
    {
        id: "03",
        icon: ClipboardList,
        title: "Place Your Order",
        description:
            "Select your favorite pizza, provide your delivery details, and submit your order easily.",
    },
    {
        id: "04",
        icon: PackageCheck,
        title: "Track Your Order",
        description:
            "Visit your customer dashboard to check whether your order is pending, accepted, or rejected.",
    },
];

const HowPizzaHubWorks = () => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="overflow-hidden bg-[#FFFCF8] px-5 py-12 md:px-8 md:py-16 lg:py-20">

            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: shouldReduceMotion ? 0 : 30,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                        duration: shouldReduceMotion ? 0 : 0.6,
                    }}
                    className="mx-auto mb-14 max-w-2xl text-center"
                >
                    <span className="mb-4 inline-block rounded-full border border-[#F0DDCD] bg-[#FFF9F2] px-5 py-2 text-sm font-semibold text-[#C62828]">
                        Simple & Easy Ordering
                    </span>

                    <h2 className="text-3xl font-extrabold leading-tight text-[#8B1E1E] sm:text-4xl lg:text-5xl">
                        How{" "}
                        <span className="text-[#F07818]">
                            PizzaHub
                        </span>{" "}
                        Works
                    </h2>

                    <p className="mt-5 text-base leading-8 text-[#765B50] md:text-lg">
                        Getting your favorite pizza is easier than ever.
                        Just follow four simple steps and enjoy a smooth
                        ordering experience with PizzaHub.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.id}
                                initial={{
                                    opacity: 0,
                                    y: shouldReduceMotion ? 0 : 35,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                transition={{
                                    duration: shouldReduceMotion ? 0 : 0.5,
                                    delay: shouldReduceMotion ? 0 : index * 0.12,
                                }}
                                whileHover={
                                    shouldReduceMotion
                                        ? {}
                                        : { y: -6 }
                                }
                                className="relative rounded-2xl border border-[#F0DDCD] bg-[#FFF9F2] p-7 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-[#8B1E1E]/10"
                            >
                                {/* Step Number */}
                                <span className="absolute right-5 top-5 text-3xl font-extrabold text-[#F0DDCD]">
                                    {step.id}
                                </span>

                                {/* Icon */}
                                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FCE9DC] text-[#C62828] transition-colors duration-300 group-hover:bg-[#C62828]">
                                    <Icon size={34} strokeWidth={1.8} />
                                </div>

                                {/* Title */}
                                <h3 className="mb-3 text-xl font-bold text-[#8B1E1E]">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm leading-7 text-[#765B50]">
                                    {step.description}
                                </p>

                                {/* Arrow */}
                                {index !== steps.length - 1 && (
                                    <div className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 text-[#F07818] lg:block">
                                        <ArrowRight size={28} />
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}

                </div>

            </div>

        </section>
    );
};

export default HowPizzaHubWorks;
