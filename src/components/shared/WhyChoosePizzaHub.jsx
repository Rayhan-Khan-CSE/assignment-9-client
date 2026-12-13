
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    Pizza,
    Store,
    ShoppingBag,
    ClipboardCheck,
} from "lucide-react";

const benefits = [
    {
        id: 1,
        icon: Pizza,
        title: "Fresh & Delicious",
        description:
            "Enjoy delicious pizzas prepared by local pizza shops with fresh ingredients and great taste.",
    },
    {
        id: 2,
        icon: Store,
        title: "Local Pizza Shops",
        description:
            "Discover different local pizza shops and explore their delicious menus in one place.",
    },
    {
        id: 3,
        icon: ShoppingBag,
        title: "Easy Online Ordering",
        description:
            "Find your favorite pizza, choose what you love, and place your order with just a few clicks.",
    },
    {
        id: 4,
        icon: ClipboardCheck,
        title: "Track Your Orders",
        description:
            "Stay updated and easily check your order status from your personal dashboard.",
    },
];

const WhyChoosePizzaHub = () => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="bg-[#FFF9F2] px-5 py-16 md:px-8 md:py-20 lg:py-24">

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
                    className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
                >
                    <span className="mb-4 inline-block rounded-full border border-[#F0DDCD] bg-[#FFFCF8] px-5 py-2 text-sm font-semibold text-[#C62828]">
                        Why PizzaHub?
                    </span>

                    <h2 className="text-3xl font-extrabold leading-tight text-[#8B1E1E] sm:text-4xl lg:text-5xl">
                        Why Choose{" "}
                        <span className="text-[#F07818]">
                            PizzaHub?
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-[#765B50] md:text-lg">
                        Your favorite pizza experience starts here.
                        Discover local pizza shops, explore delicious
                        menus, and enjoy an easy ordering experience
                        with PizzaHub.
                    </p>
                </motion.div>

                {/* Benefits Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon;

                        return (
                            <motion.div
                                key={benefit.id}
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
                                className="group rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-7 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-[#8B1E1E]/10"
                            >
                                {/* Icon */}
                                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FCE9DC] text-[#C62828] transition-colors duration-300 group-hover:bg-[#C62828] group-hover:text-white">
                                    <Icon size={30} strokeWidth={1.8} />
                                </div>

                                {/* Title */}
                                <h3 className="mb-3 text-xl font-bold text-[#8B1E1E]">
                                    {benefit.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm leading-7 text-[#765B50]">
                                    {benefit.description}
                                </p>
                            </motion.div>
                        );
                    })}

                </div>

            </div>

        </section>
    );
};

export default WhyChoosePizzaHub;
