
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
    ShoppingBag,
    CalendarDays,
    MapPin,
    Loader2,
    XCircle,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cancellingId, setCancellingId] = useState(null);

    // Fetch Orders
    const fetchOrders = async () => {
        try {
            const result = await apiFetch("/customer/orders");

            setOrders(
                Array.isArray(result)
                    ? result
                    : Array.isArray(result.data)
                        ? result.data
                        : []
            );
        } catch (error) {
            toast.error(error.message || "Failed to load orders!");
        } finally {
            setLoading(false);
        }
    };

    // Load Orders Initially
    useEffect(() => {
        let ignore = false;

        const loadOrders = async () => {
            try {
                const result = await apiFetch("/customer/orders");

                if (!ignore) {
                    setOrders(
                        Array.isArray(result)
                            ? result
                            : Array.isArray(result.data)
                                ? result.data
                                : []
                    );
                }
            } catch (error) {
                if (!ignore) {
                    toast.error(error.message || "Failed to load orders!");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadOrders();

        return () => {
            ignore = true;
        };
    }, []);

    // Cancel Order
    const handleCancel = async (id) => {
        try {
            setCancellingId(id);

            const result = await apiFetch(
                `/customer/orders/${id}/cancel`,
                {
                    method: "PATCH",
                }
            );

            toast.success(
                result.message || "Order cancelled successfully!"
            );

            // Automatically refresh orders
            await fetchOrders();

        } catch (error) {
            toast.error(error.message || "Failed to cancel order!");
        } finally {
            setCancellingId(null);
        }
    };

    // Status Styles
    const getStatusStyle = (status) => {
        const styles = {
            Pending: "bg-orange-100 text-orange-700",
            Accepted: "bg-green-100 text-green-700",
            Rejected: "bg-red-100 text-red-700",
            Cancelled: "bg-gray-100 text-gray-700",
        };

        return styles[status] || "bg-gray-100 text-gray-700";
    };

    // Loading State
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
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-[#8B1E1E]">
                    My Orders
                </h1>

                <p className="mt-2 text-sm text-[#80675B]">
                    View and manage all your pizza orders.
                </p>
            </div>

            {/* Orders */}
            {orders.length === 0 ? (

                <div className="rounded-2xl border border-dashed border-[#EAD7C7] bg-[#FFFCF8] px-5 py-16 text-center">

                    <ShoppingBag
                        size={48}
                        className="mx-auto text-[#C62828]"
                    />

                    <h2 className="mt-4 text-xl font-bold text-[#8B1E1E]">
                        No Orders Yet!
                    </h2>

                    <p className="mt-2 text-sm text-[#80675B]">
                        Your delicious pizza journey starts here.
                    </p>

                </div>

            ) : (

                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

                    {orders.map((order) => (

                        <div
                            key={order._id}
                            className="overflow-hidden rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] shadow-sm"
                        >

                            {/* Item Information */}
                            <div className="flex gap-4 p-5">

                                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#FCE9DC]">

                                    {order.itemImage && (
                                        <Image
                                            src={order.itemImage}
                                            alt={order.itemName || "Pizza"}
                                            fill
                                            unoptimized
                                            sizes="96px"
                                            className="object-cover"
                                        />
                                    )}

                                </div>

                                <div className="min-w-0 flex-1">

                                    <h2 className="font-bold text-[#8B1E1E]">
                                        {order.itemName}
                                    </h2>

                                    <p className="mt-1 text-sm text-[#80675B]">
                                        Vendor: {order.vendorName}
                                    </p>

                                    <p className="mt-2 font-bold text-[#C62828]">
                                        ৳{order.itemPrice}
                                    </p>

                                    <span
                                        className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.status)}`}
                                    >
                                        {order.status}
                                    </span>

                                </div>

                            </div>

                            {/* Order Details */}
                            <div className="border-t border-[#F0DDCD] p-5">

                                <div className="space-y-3 text-sm text-[#765B50]">

                                    <p className="flex items-start gap-2">
                                        <CalendarDays
                                            size={17}
                                            className="shrink-0 text-[#C62828]"
                                        />
                                        Delivery: {order.deliveryDate}
                                    </p>

                                    <p className="flex items-start gap-2">
                                        <MapPin
                                            size={17}
                                            className="shrink-0 text-[#C62828]"
                                        />
                                        Address: {order.deliveryAddress}
                                    </p>

                                    <p>
                                        Order Date:{" "}
                                        {order.createdAt
                                            ? new Date(order.createdAt).toLocaleDateString()
                                            : "N/A"}
                                    </p>

                                    <p>
                                        Message: {order.message || "No message"}
                                    </p>

                                </div>

                                {/* Cancel Button */}
                                {order.status === "Pending" && (

                                    <button
                                        disabled={cancellingId === order._id}
                                        onClick={() => handleCancel(order._id)}
                                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#8B1E1E] disabled:cursor-not-allowed disabled:opacity-60"
                                    >

                                        {cancellingId === order._id ? (
                                            <Loader2
                                                size={17}
                                                className="animate-spin"
                                            />
                                        ) : (
                                            <XCircle size={17} />
                                        )}

                                        {cancellingId === order._id
                                            ? "Cancelling..."
                                            : "Cancel Order"}

                                    </button>

                                )}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
};

export default MyOrders;
