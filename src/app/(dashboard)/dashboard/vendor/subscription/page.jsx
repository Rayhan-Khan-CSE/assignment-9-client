
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";
import { Check, Crown, Sparkles } from "lucide-react";

const SubscriptionPage = () => {
    const [plan, setPlan] = useState("Free");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadSubscription = async () => {
            try {
                const result = await apiFetch(
                    "/vendor/subscription"
                );

                setPlan(result.data.plan);
            } catch (error) {
                toast.error(error.message);
            } finally {
                setLoading(false);
            }
        };

        loadSubscription();
    }, []);

    const freeFeatures = [
        "Maximum 3 active menu items",
        "Basic vendor dashboard",
        "Order management",
    ];

    const premiumFeatures = [
        "Unlimited active menu items",
        "Premium vendor badge",
        "Featured menu placement",
        "All Free plan features",
    ];

    if (loading) {
        return <p>Loading subscription...</p>;
    }

    return (
        <div className="space-y-6">

            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E]">
                    Subscription Plans
                </h2>

                <p className="mt-2 text-sm text-[#80675B]">
                    Choose a plan that works best for your business.
                </p>
            </div>

            <div className="rounded-2xl border border-[#F0DDCD] bg-white p-5 sm:p-7">

                <p className="text-sm text-[#80675B]">
                    Your Current Plan
                </p>

                <div className="mt-2 flex items-center gap-3">

                    <Crown className="text-[#E85D04]" size={30} />

                    <h3 className="text-2xl font-black text-[#8B1E1E]">
                        {plan}
                    </h3>

                </div>

            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                <div className="rounded-2xl border border-[#F0DDCD] bg-white p-6">

                    <h3 className="text-xl font-black text-[#8B1E1E]">
                        Free Plan
                    </h3>

                    <p className="mt-2 text-3xl font-black text-[#C62828]">
                        ৳0
                    </p>

                    <div className="my-6 space-y-4">

                        {freeFeatures.map((feature) => (
                            <div
                                key={feature}
                                className="flex items-center gap-3 text-sm text-[#765B50]"
                            >
                                <Check
                                    size={18}
                                    className="text-green-600"
                                />
                                {feature}
                            </div>
                        ))}

                    </div>

                    <button
                        disabled
                        className="w-full rounded-xl border border-[#EAD7C7] py-3 font-bold text-[#8B1E1E] disabled:opacity-70"
                    >
                        {plan === "Free"
                            ? "Current Plan"
                            : "Free Plan"}
                    </button>

                </div>

                <div className="rounded-2xl border-2 border-[#C62828] bg-white p-6 shadow-lg shadow-[#C62828]/10">

                    <div className="flex items-center justify-between">

                        <h3 className="text-xl font-black text-[#8B1E1E]">
                            Premium Plan
                        </h3>

                        <Sparkles className="text-[#E85D04]" />

                    </div>

                    <p className="mt-2 text-3xl font-black text-[#C62828]">
                        Premium
                    </p>

                    <div className="my-6 space-y-4">

                        {premiumFeatures.map((feature) => (
                            <div
                                key={feature}
                                className="flex items-center gap-3 text-sm text-[#765B50]"
                            >
                                <Check
                                    size={18}
                                    className="text-green-600"
                                />
                                {feature}
                            </div>
                        ))}

                    </div>

                    {plan === "Premium" ? (

                        <button
                            disabled
                            className="w-full rounded-xl bg-green-600 py-3 font-bold text-white"
                        >
                            Current Plan
                        </button>

                    ) : (

                        <button
                            onClick={() =>
                                toast.info(
                                    "Premium payment integration is not configured yet."
                                )
                            }
                            className="w-full rounded-xl bg-[#C62828] py-3 font-bold text-white transition hover:bg-[#8B1E1E]"
                        >
                            Upgrade to Premium
                        </button>

                    )}

                </div>

            </div>

        </div>
    );
};

export default SubscriptionPage;
