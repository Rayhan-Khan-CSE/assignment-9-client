
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import {
    CheckCircle,
    XCircle,
    Loader2,
    ArrowRight,
} from "lucide-react";

const SubscriptionSuccessPage = () => {
    const router = useRouter();

    const [status, setStatus] = useState("loading");
    const [message, setMessage] = useState(
        "Please wait while we verify your payment..."
    );

    useEffect(() => {
        let ignore = false;

        const verifyPayment = async () => {
            try {
                // Get Stripe session ID from URL
                const params = new URLSearchParams(
                    window.location.search
                );

                const sessionId = params.get("session_id");

                if (!sessionId) {
                    throw new Error("Payment session ID not found!");
                }

                // Verify payment with backend
                const result = await apiFetch(
                    "/payments/checkout-verify",
                    {
                        method: "POST",
                        body: JSON.stringify({
                            sessionId,
                        }),
                    }
                );

                if (!result.success) {
                    throw new Error(
                        result.message || "Payment verification failed!"
                    );
                }

                if (!ignore) {
                    setStatus("success");
                    setMessage(
                        result.message ||
                        "Your Premium membership is now active!"
                    );
                }
            } catch (error) {
                console.error("Payment Verification Error:", error);

                if (!ignore) {
                    setStatus("error");
                    setMessage(
                        error.message || "Payment verification failed!"
                    );
                }
            }
        };

        verifyPayment();

        return () => {
            ignore = true;
        };
    }, []);

    return (
        <div className="flex min-h-[70vh] items-center justify-center px-4">

            <div className="w-full max-w-lg rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-8 text-center shadow-lg shadow-[#8B1E1E]/5">

                {status === "loading" && (
                    <>
                        <Loader2
                            size={55}
                            className="mx-auto animate-spin text-[#C62828]"
                        />

                        <h2 className="mt-6 text-2xl font-black text-[#8B1E1E]">
                            Verifying Payment
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#80675B]">
                            {message}
                        </p>
                    </>
                )}

                {status === "success" && (
                    <>
                        <CheckCircle
                            size={60}
                            className="mx-auto text-green-600"
                        />

                        <h2 className="mt-6 text-2xl font-black text-[#8B1E1E]">
                            Payment Successful!
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#80675B]">
                            {message}
                        </p>

                        <div className="mt-6 rounded-xl bg-[#FCE9DC] p-4">
                            <p className="font-bold text-[#C62828]">
                                Lifetime Premium Activated
                            </p>

                            <p className="mt-1 text-sm text-[#80675B]">
                                Enjoy unlimited active menu items and
                                exclusive Premium features.
                            </p>
                        </div>

                        <button
                            onClick={() =>
                                router.replace(
                                    "/dashboard/vendor/subscription"
                                )
                            }
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] py-3 font-bold text-white transition hover:bg-[#8B1E1E]"
                        >
                            Go to Subscription
                            <ArrowRight size={18} />
                        </button>
                    </>
                )}

                {status === "error" && (
                    <>
                        <XCircle
                            size={60}
                            className="mx-auto text-red-600"
                        />

                        <h2 className="mt-6 text-2xl font-black text-[#8B1E1E]">
                            Payment Verification Failed
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#80675B]">
                            {message}
                        </p>

                        <button
                            onClick={() =>
                                router.replace(
                                    "/dashboard/vendor/subscription"
                                )
                            }
                            className="mt-7 w-full rounded-xl bg-[#C62828] py-3 font-bold text-white transition hover:bg-[#8B1E1E]"
                        >
                            Back to Subscription
                        </button>
                    </>
                )}

            </div>
        </div>
    );
};

export default SubscriptionSuccessPage;
