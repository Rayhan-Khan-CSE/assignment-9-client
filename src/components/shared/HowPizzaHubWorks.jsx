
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
        <section className="w-full min-w-0 overflow-hidden bg-white px-4 py-8 sm:px-5 sm:py-10 md:px-8 md:py-12 lg:py-16">
            <div className="mx-auto w-full max-w-7xl min-w-0">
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
                    className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
                >
                    <span className="mb-4 inline-block rounded-full border border-[#F0DDCD] bg-[#FFF9F2] px-4 py-2 text-xs font-semibold text-[#C62828] sm:px-5 sm:text-sm">
                        Simple & Easy Ordering
                    </span>
                    <h2 className="text-3xl font-extrabold leading-tight text-[#8B1E1E] sm:text-4xl lg:text-5xl">
                        How{" "}
                        <span className="text-[#F07818]">
                            PizzaHub
                        </span>{" "}
                        Works
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#765B50] sm:mt-5 sm:text-base sm:leading-8 md:text-lg">
                        Getting your favorite pizza is easier than ever.
                        Just follow four simple steps and enjoy a smooth
                        ordering experience with PizzaHub.
                    </p>
                </motion.div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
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
                                className="group relative min-w-0 rounded-2xl border border-[#F0DDCD] bg-[#FFF9F2] p-5 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-[#8B1E1E]/10 sm:p-6 lg:p-7"
                            >
                                <span className="absolute right-4 top-4 text-2xl font-extrabold text-[#F0DDCD] sm:right-5 sm:top-5 sm:text-3xl">
                                    {step.id}
                                </span>
                                <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-[#FCE9DC] text-[#C62828] transition-colors duration-300 group-hover:bg-[#C62828] group-hover:text-white sm:mb-6 sm:size-20">
                                    <Icon
                                        size={32}
                                        strokeWidth={1.8}
                                        className="sm:hidden"
                                    />
                                    <Icon
                                        size={34}
                                        strokeWidth={1.8}
                                        className="hidden sm:block"
                                    />
                                </div>
                                <h3 className="mb-3 wrap-break-words text-lg font-bold text-[#8B1E1E] sm:text-xl">
                                    {step.title}
                                </h3>
                                <p className="text-sm leading-7 text-[#765B50]">
                                    {step.description}
                                </p>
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
