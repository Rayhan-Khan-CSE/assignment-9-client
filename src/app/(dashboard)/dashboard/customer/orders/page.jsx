
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
    ShoppingBag,
    CalendarDays,
    MapPin,
    Loader2,
    XCircle,
    CheckCircle,
    Clock,
    Circle,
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
            Pending: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
            Accepted: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
            Rejected: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
            Cancelled: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
        };

        return styles[status] || "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
    };

    // Order Timeline
    const OrderTimeline = ({ status }) => {
        const steps = [
            {
                title: "Order Placed",
                description: "Your order has been submitted.",
                completed: true,
                icon: CheckCircle,
            },
            {
                title:
                    status === "Rejected"
                        ? "Order Rejected"
                        : status === "Cancelled"
                            ? "Order Cancelled"
                            : status === "Accepted"
                                ? "Order Accepted"
                                : "Waiting for Vendor",
                description:
                    status === "Rejected"
                        ? "Vendor has rejected your order."
                        : status === "Cancelled"
                            ? "This order has been cancelled."
                            : status === "Accepted"
                                ? "Vendor has accepted your order."
                                : "Your order is waiting for vendor approval.",
                completed: status !== "Pending",
                icon:
                    status === "Rejected" || status === "Cancelled"
                        ? XCircle
                        : status === "Accepted"
                            ? CheckCircle
                            : Clock,
            },
        ];

        return (
            <div className="mt-5 rounded-xl border border-[#F0DDCD] bg-white p-4 dark:border-gray-700 dark:bg-gray-800">

                <h3 className="mb-4 font-bold text-[#8B1E1E] dark:text-red-300">
                    Order Timeline
                </h3>

                <div className="space-y-4">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        const isNegative =
                            status === "Rejected" ||
                            status === "Cancelled";

                        return (
                            <div
                                key={step.title}
                                className="flex items-start gap-3"
                            >
                                <div className="flex flex-col items-center">
                                    <div
                                        className={`flex h-9 w-9 items-center justify-center rounded-full ${
                                            step.completed
                                                ? isNegative && index === 1
                                                    ? "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300"
                                                    : "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300"
                                                : "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300"
                                        }`}
                                    >
                                        {step.completed ? (
                                            <Icon size={19} />
                                        ) : (
                                            <Circle size={19} />
                                        )}
                                    </div>

                                    {index === 0 && (
                                        <div className="mt-1 h-5 w-0.5 bg-[#EAD7C7] dark:bg-gray-600" />
                                    )}
                                </div>

                                <div className="flex-1 pb-1">
                                    <p
                                        className={`text-sm font-bold ${
                                            step.completed
                                                ? isNegative && index === 1
                                                    ? "text-red-600 dark:text-red-400"
                                                    : "text-green-700 dark:text-green-400"
                                                : "text-[#8B1E1E] dark:text-orange-300"
                                        }`}
                                    >
                                        {step.title}
                                    </p>

                                    <p className="mt-1 text-xs text-[#80675B] dark:text-gray-400">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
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
                <h1 className="text-2xl font-bold text-[#8B1E1E] dark:text-red-300">
                    My Orders
                </h1>

                <p className="mt-2 text-sm text-[#80675B] dark:text-gray-400">
                    View and manage all your pizza orders.
                </p>
            </div>

            {/* Orders */}
            {orders.length === 0 ? (

                <div className="rounded-2xl border border-dashed border-[#EAD7C7] bg-[#FFFCF8] px-5 py-16 text-center dark:border-gray-700 dark:bg-gray-800">

                    <ShoppingBag
                        size={48}
                        className="mx-auto text-[#C62828]"
                    />

                    <h2 className="mt-4 text-xl font-bold text-[#8B1E1E] dark:text-red-300">
                        No Orders Yet!
                    </h2>

                    <p className="mt-2 text-sm text-[#80675B] dark:text-gray-400">
                        Your delicious pizza journey starts here.
                    </p>

                </div>

            ) : (

                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

                    {orders.map((order) => (

                        <div
                            key={order._id}
                            className="overflow-hidden rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] shadow-sm dark:border-gray-700 dark:bg-gray-900"
                        >

                            {/* Item Information */}
                            <div className="flex gap-4 p-5">

                                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#FCE9DC] dark:bg-gray-700">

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

                                    <h2 className="font-bold text-[#8B1E1E] dark:text-red-300">
                                        {order.itemName}
                                    </h2>

                                    <p className="mt-1 text-sm text-[#80675B] dark:text-gray-400">
                                        Vendor: {order.vendorName}
                                    </p>

                                    <p className="mt-2 font-bold text-[#C62828] dark:text-red-400">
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
                            <div className="border-t border-[#F0DDCD] p-5 dark:border-gray-700">

                                <div className="space-y-3 text-sm text-[#765B50] dark:text-gray-300">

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

                                {/* Order Timeline */}
                                <OrderTimeline status={order.status} />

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
