import { redirect } from "next/navigation";
import { stripe } from "../../lib/stripe";
import Link from "next/link";
export default async function Success({ searchParams }) {
    const { session_id } = await searchParams;
    if (!session_id)
        throw new Error("Please provide a valid session_id (cs_test_...).");
    const {
        status,
        customer_email,
        metadata,
        payment_intent,
        payment_status,
    } = await stripe.checkout.sessions.retrieve(session_id, {
        expand: ["line_items", "payment_intent"],
    });
    if (status === "open") {
        return redirect("/");
    }
    if (status === "complete" && payment_status === "paid") {
        console.log(
            status,
            customer_email,
            metadata,
            payment_intent,
            payment_status
        );
        return (
            <section
                id="success"
                className="flex min-h-[60vh] w-full items-center justify-center px-4 py-8 sm:px-6 sm:py-12"
            >
                <div className="w-full max-w-2xl rounded-xl p-5 text-center sm:p-8 md:p-10">
                    <p className="text-base leading-relaxed text-gray-700 sm:text-lg">
                        We appreciate your business! A confirmation email will
                        be sent to{" "}
                        <Link
                            href="mailto:orders@example.com"
                            className="wrap-break-words font-medium text-blue-600 underline"
                        >
                            orders@example.com
                        </Link>.
                    </p>
                </div>
            </section>
        );
    }
}