
"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";
const OrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const loadOrders = async () => {
        try {
            const result = await apiFetch("/vendor/orders");
            setOrders(result.data);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        let ignore = false;
        const fetchOrders = async () => {
            try {
                const result = await apiFetch("/vendor/orders");
                if (!ignore) {
                    setOrders(result.data);
                }
            } catch (error) {
                if (!ignore) {
                    toast.error(error.message);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };
        fetchOrders();
        return () => {
            ignore = true;
        };
    }, []);
    const updateStatus = async (id, status) => {
        try {
            await apiFetch(`/vendor/orders/${id}/status`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ status }),
            });
            toast.success(`Order ${status.toLowerCase()}!`);
            loadOrders();
        } catch (error) {
            toast.error(error.message);
        }
    };
    if (loading) {
        return <p>Loading orders...</p>;
    }
    return (
        <div className="min-w-0 space-y-6">
            <div>
                <h2 className="text-2xl font-black text-[#8B1E1E]">
                    Customer Orders
                </h2>
                <p className="mt-2 text-sm text-[#80675B]">
                    Manage your customers orders.
                </p>
            </div>
            {orders.length === 0 ? (
                <div className="rounded-xl border border-[#F0DDCD] bg-white p-6 text-center sm:p-10">
                    No orders found.
                </div>
            ) : (
                <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
                    {orders.map((order) => (
                        <div
                            key={order._id}
                            className="min-w-0 space-y-4 overflow-hidden rounded-2xl border border-[#F0DDCD] bg-white p-4 shadow-sm sm:p-5"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <h3 className="min-w-0 flex-1 wrap-break-words font-bold text-[#8B1E1E]">
                                    {order.itemName || "Menu Item"}
                                </h3>
                                <span className="shrink-0 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                                    {order.status}
                                </span>
                            </div>
                            <div className="min-w-0 space-y-2 wrap-break-words text-sm text-[#765B50]">
                                <p>
                                    <strong>Customer:</strong>{" "}
                                    {order.customerName || "Name not found"}
                                </p>
                                <p>
                                    <strong>Email:</strong>{" "}
                                    {order.customerEmail || "Email not found"}
                                </p>
                                <p>
                                    <strong>Item Price:</strong>{" "}
                                    ৳{order.itemPrice ?? 0}
                                </p>
                                <p>
                                    <strong>Delivery Date:</strong>{" "}
                                    {order.deliveryDate}
                                </p>
                                <p>
                                    <strong>Delivery Address:</strong>{" "}
                                    {order.deliveryAddress}
                                </p>
                                <p>
                                    <strong>Message:</strong>{" "}
                                    {order.message || "No message"}
                                </p>
                            </div>
                            {order.status === "Pending" && (
                                <div className="flex flex-col gap-3 sm:flex-row">
                                    <button
                                        onClick={() =>
                                            updateStatus(
                                                order._id,
                                                "Accepted"
                                            )
                                        }
                                        className="flex-1 rounded-lg bg-green-600 py-2.5 text-sm font-bold text-white hover:bg-green-700"
                                    >
                                        Accept
                                    </button>
                                    <button
                                        onClick={() =>
                                            updateStatus(
                                                order._id,
                                                "Rejected"
                                            )
                                        }
                                        className="flex-1 rounded-lg bg-red-600 py-2.5 text-sm font-bold text-white hover:bg-red-700"
                                    >
                                        Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default OrdersPage;
