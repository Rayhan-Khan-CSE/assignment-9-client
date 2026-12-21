
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, MapPin, MessageSquare, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";
const OrderForm = ({ item }) => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        deliveryDate: "",
        deliveryAddress: "",
        message: "",
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!item?._id) {
            return toast.error("Invalid menu item!");
        }
        if (
            !formData.deliveryDate ||
            !formData.deliveryAddress.trim()
        ) {
            return toast.error("Please fill all required fields!");
        }
        try {
            setLoading(true);
            const result = await apiFetch("/customer/orders", {
                method: "POST",
                body: JSON.stringify({
                    itemId: item._id,
                    deliveryDate: formData.deliveryDate,
                    deliveryAddress: formData.deliveryAddress,
                    message: formData.message,
                }),
            });
            toast.success(result.message);
            router.push("/dashboard/customer/myOrder");
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };
    return (
        <form
            onSubmit={handleSubmit}
            className="min-w-0 space-y-5 rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-4 shadow-sm sm:p-6"
        >
            <div>
                <h2 className="text-lg font-bold text-[#8B1E1E] sm:text-xl">
                    Place Your Order
                </h2>
                <p className="mt-2 text-sm text-[#80675B]">
                    Complete your delivery information.
                </p>
            </div>
            <div>
                <label className="mb-2 block text-sm font-semibold text-[#3D2924]">
                    Delivery Date *
                </label>
                <div className="relative min-w-0">
                    <CalendarDays
                        className="absolute left-3 top-3 text-[#C62828]"
                        size={19}
                    />
                    <input
                        type="date"
                        name="deliveryDate"
                        required
                        min={new Date().toLocaleDateString("en-CA")}
                        value={formData.deliveryDate}
                        onChange={handleChange}
                        className="w-full min-w-0 rounded-xl border border-[#F0DDCD] bg-white py-3 pl-11 pr-3 text-sm outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/10 sm:text-base"
                    />
                </div>
            </div>
            <div>
                <label className="mb-2 block text-sm font-semibold text-[#3D2924]">
                    Delivery Address *
                </label>
                <div className="relative min-w-0">
                    <MapPin
                        className="absolute left-3 top-3 text-[#C62828]"
                        size={19}
                    />
                    <textarea
                        name="deliveryAddress"
                        required
                        rows={3}
                        value={formData.deliveryAddress}
                        onChange={handleChange}
                        placeholder="Enter your complete delivery address"
                        className="w-full min-w-0 resize-y rounded-xl border border-[#F0DDCD] bg-white py-3 pl-11 pr-3 text-sm outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/10 sm:text-base"
                    />
                </div>
            </div>
            <div>
                <label className="mb-2 block text-sm font-semibold text-[#3D2924]">
                    Additional Message (Optional)
                </label>
                <div className="relative min-w-0">
                    <MessageSquare
                        className="absolute left-3 top-3 text-[#C62828]"
                        size={19}
                    />
                    <textarea
                        name="message"
                        rows={2}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Any special instructions?"
                        className="w-full min-w-0 resize-y rounded-xl border border-[#F0DDCD] bg-white py-3 pl-11 pr-3 text-sm outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/10 sm:text-base"
                    />
                </div>
            </div>
            <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#8B1E1E] disabled:opacity-60 sm:px-5 sm:text-base"
            >
                {loading && (
                    <Loader2 size={18} className="animate-spin" />
                )}

                {loading ? "Placing Order..." : "Confirm Order"}
            </button>
        </form>
    );
};
export default OrderForm;
