
import Link from "next/link";
import {
    XCircle,
    RefreshCw,
    ArrowLeft,
    ShieldCheck,
} from "lucide-react";

const PaymentCancelPage = () => {
    return (
        <section className="flex min-h-screen items-center justify-center bg-[#FFF9F2] px-4 py-12">

            <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-[#F0DDCD] bg-white shadow-lg">

                {/* Top Design */}
                <div className="h-2 bg-linear-to-r from-[#F07818] to-[#C62828]" />

                <div className="p-8 text-center sm:p-10">

                    {/* Cancel Icon */}
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
                        <XCircle
                            size={55}
                            className="text-red-500"
                        />
                    </div>

                    {/* Heading */}
                    <h1 className="mt-6 text-3xl font-black text-[#8B1E1E]">
                        Payment Cancelled
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-[#80675B]">
                        Your payment was cancelled before completion.
                        No payment has been processed, and your
                        Premium subscription has not been activated.
                    </p>

                    {/* Information */}
                    <div className="mt-7 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-left">
                        <div className="flex items-start gap-3">
                            <ShieldCheck
                                size={22}
                                className="mt-1 shrink-0 text-[#F07818]"
                            />

                            <div>
                                <h2 className="font-bold text-[#8B1E1E]">
                                    Your Account is Safe
                                </h2>

                                <p className="mt-1 text-sm leading-6 text-[#80675B]">
                                    You can continue using your current
                                    subscription plan. You can try the
                                    Premium upgrade again whenever you want.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 flex flex-col gap-3">

                        <Link
                            href="/dashboard/vendor/subscription"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C62828] px-6 py-3.5 font-bold text-white transition hover:bg-[#8B1E1E]"
                        >
                            <RefreshCw size={19} />
                            Try Again
                        </Link>

                        <Link
                            href="/dashboard/vendor"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#EAD7C7] px-6 py-3.5 font-semibold text-[#8B1E1E] transition hover:bg-[#FFF9F2]"
                        >
                            <ArrowLeft size={19} />
                            Back to Dashboard
                        </Link>

                    </div>

                    <p className="mt-7 text-xs text-[#80675B]">
                        Fresh Taste, Happy Moments — PizzaHub
                    </p>

                </div>
            </div>
        </section>
    );
};

export default PaymentCancelPage;
