
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

import {
    CheckCircle,
    XCircle,
    Loader2,
    ArrowRight,
    Clock,
    RefreshCw,
} from "lucide-react";

const SubscriptionSuccessPage = () => {
    const router = useRouter();

    const [status, setStatus] = useState("loading");

    const [message, setMessage] = useState(
        "Please wait while we verify your payment..."
    );

    const [retryKey, setRetryKey] = useState(0);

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
                    throw new Error(
                        "Payment session ID not found!"
                    );
                }

                // Check webhook activation status
                const maxAttempts = 15;

                for (
                    let attempt = 1;
                    attempt <= maxAttempts;
                    attempt++
                ) {
                    if (ignore) return;

                    setStatus("loading");

                    setMessage(
                        attempt === 1
                            ? "Verifying your payment..."
                            : "Payment received! Waiting for Stripe webhook confirmation..."
                    );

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
                            result.message ||
                            "Payment verification failed!"
                        );
                    }

                    // Premium is activated by the verified webhook
                    if (result.activated === true) {
                        if (!ignore) {
                            setStatus("success");

                            setMessage(
                                result.message ||
                                "Your Lifetime Premium membership is now active!"
                            );
                        }

                        return;
                    }

                    // Webhook has not activated Premium yet
                    if (result.activated === false) {
                        if (attempt < maxAttempts) {
                            await new Promise((resolve) =>
                                setTimeout(resolve, 2000)
                            );

                            continue;
                        }

                        // Payment is complete, but webhook is still pending
                        if (!ignore) {
                            setStatus("pending");

                            setMessage(
                                "Your payment was successful! We are waiting for Stripe to confirm and activate your Premium membership. Please check again shortly."
                            );
                        }

                        return;
                    }

                    throw new Error(
                        "Unexpected payment verification response!"
                    );
                }
            } catch (error) {
                console.error(
                    "Payment Verification Error:",
                    error
                );

                if (!ignore) {
                    setStatus("error");

                    setMessage(
                        error.message ||
                        "Payment verification failed!"
                    );
                }
            }
        };

        verifyPayment();

        return () => {
            ignore = true;
        };
    }, [retryKey]);

    // Manually check payment again
    const handleRetry = () => {
        setStatus("loading");
        setRetryKey((previous) => previous + 1);
    };

    // Go back to subscription page
    const goToSubscription = () => {
        router.replace(
            "/dashboard/vendor/subscription"
        );
    };

    return (
        <div className="flex min-h-[70vh] items-center justify-center px-4">

            <div className="w-full max-w-lg rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-8 text-center shadow-lg shadow-[#8B1E1E]/5">

                {/* Loading */}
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

                {/* Success */}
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
                            onClick={goToSubscription}
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] py-3 font-bold text-white transition hover:bg-[#8B1E1E]"
                        >
                            Go to Subscription
                            <ArrowRight size={18} />
                        </button>
                    </>
                )}

                {/* Pending */}
                {status === "pending" && (
                    <>
                        <Clock
                            size={60}
                            className="mx-auto text-orange-500"
                        />

                        <h2 className="mt-6 text-2xl font-black text-[#8B1E1E]">
                            Payment Received!
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#80675B]">
                            {message}
                        </p>

                        <div className="mt-6 rounded-xl bg-orange-50 p-4">
                            <p className="font-bold text-orange-700">
                                Premium Activation Pending
                            </p>

                            <p className="mt-1 text-sm text-[#80675B]">
                                Your payment is complete. Your Premium
                                benefits will be available after webhook
                                confirmation.
                            </p>
                        </div>

                        <button
                            onClick={handleRetry}
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] py-3 font-bold text-white transition hover:bg-[#8B1E1E]"
                        >
                            <RefreshCw size={18} />
                            Check Again
                        </button>

                        <button
                            onClick={goToSubscription}
                            className="mt-3 w-full rounded-xl border border-[#F0DDCD] py-3 font-bold text-[#8B1E1E] transition hover:bg-[#FCE9DC]"
                        >
                            Back to Subscription
                        </button>
                    </>
                )}

                {/* Error */}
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
                            onClick={handleRetry}
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] py-3 font-bold text-white transition hover:bg-[#8B1E1E]"
                        >
                            <RefreshCw size={18} />
                            Try Again
                        </button>

                        <button
                            onClick={goToSubscription}
                            className="mt-3 w-full rounded-xl border border-[#F0DDCD] py-3 font-bold text-[#8B1E1E] transition hover:bg-[#FCE9DC]"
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
