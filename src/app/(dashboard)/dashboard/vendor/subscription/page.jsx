
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";
import {
    Check,
    Crown,
    Sparkles,
    Loader2,
    Infinity,
    ShieldCheck,
} from "lucide-react";

const SubscriptionPage = () => {
    const [plan, setPlan] = useState("Free");
    const [loading, setLoading] = useState(true);
    const [checkoutLoading, setCheckoutLoading] = useState(false);

    // Load subscription from backend
    useEffect(() => {
        let ignore = false;

        const fetchSubscription = async () => {
            try {
                const result = await apiFetch("/vendor/subscription");

                if (!ignore) {
                    setPlan(result?.data?.plan || "Free");
                }
            } catch (error) {
                if (!ignore) {
                    console.error("Subscription Error:", error);
                    toast.error(
                        error.message || "Failed to load subscription!"
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchSubscription();

        return () => {
            ignore = true;
        };
    }, []);

    // Start Stripe Checkout
    const handleUpgrade = async () => {
        if (checkoutLoading || plan === "Premium") return;

        try {
            setCheckoutLoading(true);

            const result = await apiFetch("/payments/checkout", {
                method: "POST",
            });

            if (result?.success && result?.url) {
                window.location.href = result.url;
                return;
            }

            toast.error(
                result?.message || "Unable to start payment!"
            );
        } catch (error) {
            console.error("Checkout Error:", error);
            toast.error(
                error.message || "Payment checkout failed!"
            );
        } finally {
            setCheckoutLoading(false);
        }
    };

    const freeFeatures = [
        "Maximum 3 active menu items",
        "Basic vendor dashboard",
        "Order management",
        "Standard menu visibility",
    ];

    const premiumFeatures = [
        "Unlimited active menu items",
        "Lifetime Premium membership",
        "Premium vendor badge",
        "Featured menu placement",
        "Priority business visibility",
        "All Free plan features",
    ];

    if (loading) {
        return (
            <div className="flex min-h-75 items-center justify-center">
                <Loader2
                    className="animate-spin text-[#C62828]"
                    size={35}
                />
            </div>
        );
    }

    return (
        <div className="space-y-8">

            {/* Page Heading */}
            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E] sm:text-3xl">
                    Subscription Plans
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#80675B]">
                    Choose the perfect plan and grow your pizza business
                    with PizzaHub.
                </p>
            </div>

            {/* Current Plan */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-5 sm:flex-row sm:items-center sm:p-6">

                <div>
                    <p className="text-sm font-medium text-[#80675B]">
                        Your Current Plan
                    </p>

                    <div className="mt-2 flex items-center gap-3">
                        <Crown className="text-[#E85D04]" size={28} />

                        <h3 className="text-2xl font-black text-[#8B1E1E]">
                            {plan}
                        </h3>
                    </div>
                </div>

                <span className="w-fit rounded-full bg-[#FCE9DC] px-4 py-2 text-sm font-bold text-[#C62828]">
                    {plan === "Premium"
                        ? "Lifetime Member"
                        : "Free Membership"}
                </span>
            </div>

            {/* Subscription Cards */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                {/* FREE PLAN */}
                <div className="flex flex-col rounded-2xl border border-[#F0DDCD] bg-white p-6 shadow-sm sm:p-8">

                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex size-12 items-center justify-center rounded-xl bg-[#FCE9DC]">
                                <Crown
                                    className="text-[#C62828]"
                                    size={25}
                                />
                            </div>

                            <div>
                                <h3 className="text-xl font-black text-[#8B1E1E]">
                                    Free Plan
                                </h3>

                                <p className="text-xs text-[#80675B]">
                                    Perfect for getting started
                                </p>
                            </div>
                        </div>

                        <div className="mt-7">
                            <div className="flex items-end gap-2">
                                <span className="text-4xl font-black text-[#C62828]">
                                    $0
                                </span>

                                <span className="pb-1 text-sm text-[#80675B]">
                                    / forever
                                </span>
                            </div>

                            <p className="mt-2 text-sm text-[#80675B]">
                                Start your online pizza business for free.
                            </p>
                        </div>

                        <div className="my-7 border-t border-[#F0DDCD]" />

                        <p className="mb-5 font-bold text-[#3D2924]">
                            Whats included:
                        </p>

                        <div className="space-y-4">
                            {freeFeatures.map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-start gap-3 text-sm text-[#765B50]"
                                >
                                    <Check
                                        size={18}
                                        className="shrink-0 text-green-600"
                                    />

                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        type="button"
                        disabled
                        className="mt-8 w-full rounded-xl border border-[#EAD7C7] bg-[#FFF9F2] py-3 font-bold text-[#8B1E1E] disabled:cursor-not-allowed"
                    >
                        {plan === "Free"
                            ? "Your Current Plan"
                            : "Free Plan"}
                    </button>
                </div>

                {/* PREMIUM PLAN */}
                <div className="relative flex flex-col overflow-hidden rounded-2xl border-2 border-[#C62828] bg-white p-6 shadow-lg shadow-[#8B1E1E]/10 sm:p-8">

                    {/* Popular Label */}
                    <div className="absolute right-0 top-0 rounded-bl-xl bg-[#C62828] px-4 py-2 text-xs font-bold text-white">
                        BEST VALUE
                    </div>

                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex size-12 items-center justify-center rounded-xl bg-[#FCE9DC]">
                                <Sparkles
                                    className="text-[#E85D04]"
                                    size={25}
                                />
                            </div>

                            <div>
                                <h3 className="text-xl font-black text-[#8B1E1E]">
                                    Premium Plan
                                </h3>

                                <p className="text-xs text-[#80675B]">
                                    Grow without limits
                                </p>
                            </div>
                        </div>

                        <div className="mt-7">
                            <div className="flex flex-wrap items-end gap-2">
                                <span className="text-4xl font-black text-[#C62828]">
                                    $20
                                </span>

                                <span className="pb-1 text-sm font-semibold text-[#80675B]">
                                    / one-time payment
                                </span>
                            </div>

                            <p className="mt-2 text-sm text-[#80675B]">
                                Pay once and enjoy unlimited premium features.
                            </p>
                        </div>

                        <div className="my-7 border-t border-[#F0DDCD]" />

                        <p className="mb-5 font-bold text-[#3D2924]">
                            Everything included:
                        </p>

                        <div className="space-y-4">
                            {premiumFeatures.map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-start gap-3 text-sm text-[#765B50]"
                                >
                                    <Check
                                        size={18}
                                        className="shrink-0 text-green-600"
                                    />

                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {plan === "Premium" ? (
                        <button
                            type="button"
                            disabled
                            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-bold text-white"
                        >
                            <ShieldCheck size={19} />
                            Lifetime Premium Active
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleUpgrade}
                            disabled={checkoutLoading}
                            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] py-3 font-bold text-white transition hover:bg-[#8B1E1E] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {checkoutLoading ? (
                                <>
                                    <Loader2
                                        size={19}
                                        className="animate-spin"
                                    />
                                    Redirecting to Stripe...
                                </>
                            ) : (
                                <>
                                    <Crown size={19} />
                                    Upgrade for $20
                                </>
                            )}
                        </button>
                    )}

                    <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-[#80675B]">
                        <ShieldCheck size={15} />
                        Secure payment powered by Stripe
                    </p>
                </div>
            </div>

            {/* Bottom Information */}
            <div className="rounded-xl border border-[#F0DDCD] bg-[#FFFCF8] p-5">
                <div className="flex items-start gap-3">
                    <Infinity
                        className="shrink-0 text-[#E85D04]"
                        size={23}
                    />

                    <div>
                        <h3 className="font-bold text-[#8B1E1E]">
                            Unlimited Possibilities
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-[#80675B]">
                            Upgrade to Premium and enjoy lifetime access
                            to unlimited active menu items and exclusive
                            vendor features.
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default SubscriptionPage;
