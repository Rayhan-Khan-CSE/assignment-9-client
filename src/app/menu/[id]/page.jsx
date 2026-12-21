
"use client";
import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import {
    MapPin,
    Store,
    Pizza,
    ShoppingCart,
    ArrowLeft,
    ShieldCheck,
    Loader2,
    CreditCard,
    X,
    CheckCircle2,
    LockKeyhole,
} from "lucide-react";
const MenuDetailsContent = () => {
    const { id } = useParams();
    const { data: session, isPending: sessionLoading } = useSession();
    const user = session?.user;
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedImage, setSelectedImage] = useState("");
    const [deliveryDate, setDeliveryDate] = useState("");
    const [deliveryAddress, setDeliveryAddress] = useState("");
    const [message, setMessage] = useState("");
    const [ordering, setOrdering] = useState(false);
    const [success, setSuccess] = useState("");
    const [orderError, setOrderError] = useState("");
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    useEffect(() => {
        if (!id) return;
        let ignore = false;
        const fetchMenuItem = async () => {
            try {
                const result = await apiFetch("/menuItems");
                if (!ignore) {
                    const foundItem = Array.isArray(result)
                        ? result.find((menuItem) => menuItem._id === id)
                        : null;
                    if (foundItem) {
                        setItem(foundItem);
                        const itemImages = [
                            ...(Array.isArray(foundItem.images)
                                ? foundItem.images
                                : []),
                            foundItem.image,
                        ].filter(Boolean);
                        setSelectedImage(itemImages[0] || "");
                    } else {
                        setError(
                            "This menu item was not found or is no longer available."
                        );
                    }
                }
            } catch (error) {
                console.error("Menu details error:", error);
                if (!ignore) {
                    setError(
                        "Unable to load menu details. Please try again later."
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };
        fetchMenuItem();
        return () => {
            ignore = true;
        };
    }, [id]);
    const images = item
        ? [
            ...(Array.isArray(item.images) ? item.images : []),
            item.image,
        ].filter(Boolean).filter(
            (image, index, array) => array.indexOf(image) === index
        )
        : [];
    const isLoggedIn = !!user;
    const isCustomer = user?.role === "customer";
    const isVendor = user?.role === "vendor";
    const isAdmin = user?.role === "admin";
    const isOwnItem = isVendor && item?.vendorId === user?.id;
    const canOrder =
        isLoggedIn &&
        isCustomer &&
        item?.status === "Approved" &&
        item?.isAvailable === true;
    const handleOrder = (e) => {
        e.preventDefault();
        setSuccess("");
        setOrderError("");
        if (!isLoggedIn) {
            setOrderError("Please sign in to place an order.");
            return;
        }
        if (!isCustomer) {
            setOrderError(
                "Only customers can place orders. Vendors and admins cannot order."
            );
            return;
        }
        if (isOwnItem) {
            setOrderError("You cannot order your own menu items.");
            return;
        }
        if (
            item.status !== "Approved" ||
            item.isAvailable !== true
        ) {
            setOrderError("This menu item is not available for ordering.");
            return;
        }
        if (!deliveryDate || !deliveryAddress.trim()) {
            setOrderError("Please provide delivery date and address.");
            return;
        }
        setShowPaymentModal(true);
    };
    const handleDemoPayment = async () => {
        if (ordering) return;
        try {
            setOrdering(true);
            setOrderError("");
            await apiFetch("/customer/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    itemId: item._id,
                    deliveryDate,
                    deliveryAddress: deliveryAddress.trim(),
                    message: message.trim(),
                }),
            });
            setShowPaymentModal(false);
            setShowSuccessModal(true);
            setSuccess("Your order has been placed successfully!");
            setDeliveryDate("");
            setDeliveryAddress("");
            setMessage("");
        } catch (error) {
            console.error("Order error:", error);
            setOrderError(
                error.message || "Failed to place your order."
            );
        } finally {
            setOrdering(false);
        }
    };
    const formatPrice = (price) => {
        return `৳${Number(price || 0).toFixed(2)}`;
    };
    if (loading || sessionLoading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#FFF9F2]">
                <Loader2 className="h-10 w-10 animate-spin text-[#C62828]" />
            </div>
        );
    }
    if (error || !item) {
        return (
            <section className="flex min-h-[70vh] items-center justify-center bg-[#FFF9F2] px-4 py-8 sm:px-5">
                <div className="w-full max-w-lg rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-5 text-center sm:p-8">
                    <Pizza className="mx-auto mb-4 h-14 w-14 text-[#C62828]" />
                    <h1 className="text-xl font-bold text-[#8B1E1E] sm:text-2xl">
                        Menu Item Not Found
                    </h1>
                    <p className="mt-3 wrap-break-words text-[#765B50]">
                        {error || "This menu item is not available."}
                    </p>
                    <Link
                        href="/menu"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C62828] px-6 py-3 font-semibold text-white hover:bg-[#8B1E1E]"
                    >
                        <ArrowLeft size={18} />
                        Back to Menu
                    </Link>
                </div>
            </section>
        );
    }
    return (
        <section className="min-h-screen min-w-0 bg-[#FFF9F2] px-3 py-8 sm:px-5 sm:py-12 md:px-8 md:py-16">
            <div className="mx-auto max-w-7xl min-w-0">
                <Link
                    href="/menu"
                    className="mb-6 inline-flex items-center gap-2 font-semibold text-[#C62828] hover:text-[#8B1E1E] sm:mb-8"
                >
                    <ArrowLeft size={19} />
                    Back to Menu
                </Link>
                <div className="grid min-w-0 grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-14">
                    <div className="min-w-0">
                        <div className="relative h-64 overflow-hidden rounded-2xl border border-[#F0DDCD] bg-[#FCE9DC] sm:h-100 lg:h-120">
                            {selectedImage ? (
                                <Image
                                    src={selectedImage}
                                    alt={item.name}
                                    fill
                                    unoptimized
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center">
                                    <Pizza
                                        size={90}
                                        className="text-[#C62828]"
                                    />
                                </div>
                            )}
                        </div>
                        {images.length > 1 && (
                            <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-3">
                                {images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(image)}
                                        className={`relative h-16 overflow-hidden rounded-xl border-2 transition sm:h-24 ${selectedImage === image
                                                ? "border-[#C62828]"
                                                : "border-[#F0DDCD]"
                                            }`}
                                        aria-label={`View image ${index + 1}`}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${item.name} image ${index + 1}`}
                                            fill
                                            unoptimized
                                            sizes="120px"
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="min-w-0">
                        <span className="inline-block rounded-full bg-[#FCE9DC] px-4 py-2 text-sm font-semibold text-[#C62828]">
                            {item.category}
                        </span>
                        <h1 className="mt-5 wrap-break-words text-3xl font-extrabold leading-tight text-[#8B1E1E] sm:text-4xl lg:text-5xl">
                            {item.name}
                        </h1>
                        <p className="mt-5 text-2xl font-extrabold text-[#F07818] sm:text-3xl">
                            {formatPrice(item.price)}
                        </p>
                        <div className="mt-7">
                            <h2 className="text-xl font-bold text-[#3D2924]">
                                About This Item
                            </h2>
                            <p className="mt-3 whitespace-pre-line wrap-break-words text-base leading-8 text-[#765B50]">
                                {item.description || "No description available."}
                            </p>
                        </div>
                        <div className="mt-7 flex min-w-0 items-start gap-3 border-t border-[#F0DDCD] pt-6">
                            <MapPin className="mt-1 shrink-0 text-[#C62828]" size={21} />
                            <div className="min-w-0">
                                <h3 className="font-bold text-[#8B1E1E]">
                                    Location
                                </h3>
                                <p className="mt-1 wrap-break-words text-[#765B50]">
                                    {item.location || "Location not provided"}
                                </p>
                            </div>
                        </div>
                        <div className="mt-5 flex min-w-0 items-start gap-3 border-t border-[#F0DDCD] pt-6">
                            <Store className="mt-1 shrink-0 text-[#C62828]" size={21} />
                            <div className="min-w-0">
                                <h3 className="font-bold text-[#8B1E1E]">
                                    Vendor Information
                                </h3>
                                <p className="mt-1 wrap-break-words text-[#765B50]">
                                    {item.vendorName || "PizzaHub Vendor"}
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 min-w-0 rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-4 sm:p-7">
                            <h2 className="text-xl font-bold text-[#8B1E1E]">
                                Place Your Order
                            </h2>
                            {!isLoggedIn && (
                                <div className="mt-5">
                                    <p className="text-sm leading-7 text-[#765B50]">
                                        Please sign in with your customer account to order this item.
                                    </p>
                                    <Link
                                        href="/signin"
                                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 py-3 font-semibold text-white hover:bg-[#8B1E1E]"
                                    >
                                        Sign In to Order
                                        <ArrowLeft size={18} />
                                    </Link>
                                </div>
                            )}
                            {isAdmin && (
                                <p className="mt-4 rounded-xl bg-[#FCE9DC] p-4 text-sm text-[#8B1E1E]">
                                    Admin accounts cannot place customer orders.
                                </p>
                            )}
                            {isVendor && (
                                <p className="mt-4 rounded-xl bg-[#FCE9DC] p-4 text-sm text-[#8B1E1E]">
                                    {isOwnItem
                                        ? "You cannot order your own menu items."
                                        : "Vendor accounts cannot place customer orders."}
                                </p>
                            )}
                            {isCustomer && !canOrder && (
                                <p className="mt-4 rounded-xl bg-[#FCE9DC] p-4 text-sm text-[#8B1E1E]">
                                    This menu item is currently unavailable for ordering.
                                </p>
                            )}
                            {canOrder && (
                                <form
                                    onSubmit={handleOrder}
                                    className="mt-5 space-y-5"
                                >
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-[#3D2924]">
                                            Delivery Date *
                                        </label>
                                        <input
                                            type="date"
                                            value={deliveryDate}
                                            onChange={(e) => setDeliveryDate(e.target.value)}
                                            min={new Date().toLocaleDateString("en-CA")}
                                            required
                                            className="w-full min-w-0 rounded-xl border border-[#EAD7C7] bg-white px-4 py-3 text-[#3D2924] outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/10"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-[#3D2924]">
                                            Delivery Address *
                                        </label>
                                        <textarea
                                            value={deliveryAddress}
                                            onChange={(e) => setDeliveryAddress(e.target.value)}
                                            rows={3}
                                            required
                                            placeholder="Enter your complete delivery address"
                                            className="w-full min-w-0 resize-none rounded-xl border border-[#EAD7C7] bg-white px-4 py-3 text-[#3D2924] outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/10"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-[#3D2924]">
                                            Additional Message (Optional)
                                        </label>
                                        <textarea
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            rows={2}
                                            placeholder="Any special instructions?"
                                            className="w-full min-w-0 resize-none rounded-xl border border-[#EAD7C7] bg-white px-4 py-3 text-[#3D2924] outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/10"
                                        />
                                    </div>
                                    {orderError && (
                                        <p className="wrap-break-words rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                            {orderError}
                                        </p>
                                    )}
                                    {success && (
                                        <p className="wrap-break-words rounded-lg bg-green-50 p-3 text-sm text-green-700">
                                            {success}
                                        </p>
                                    )}
                                    <button
                                        type="submit"
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 py-3.5 font-bold text-white transition-colors hover:bg-[#8B1E1E]"
                                    >
                                        <ShoppingCart size={20} />
                                        Order Now — {formatPrice(item.price)}
                                    </button>
                                    <p className="flex flex-wrap items-center justify-center gap-2 text-center text-xs text-[#765B50]">
                                        <ShieldCheck size={16} />
                                        Secure ordering through PizzaHub
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {showPaymentModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-4">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="payment-title"
                        className="relative my-auto w-full max-w-md rounded-3xl bg-white p-4 shadow-2xl sm:p-7"
                    >
                        <button
                            type="button"
                            onClick={() => {
                                if (!ordering) {
                                    setShowPaymentModal(false);
                                }
                            }}
                            disabled={ordering}
                            className="absolute right-3 top-3 rounded-full bg-[#FFF9F2] p-2 text-[#765B50] transition hover:bg-[#FCE9DC] sm:right-4 sm:top-4"
                            aria-label="Close payment modal"
                        >
                            <X size={20} />
                        </button>
                        <div className="pr-8">
                            <div className="flex items-center gap-2">
                                <CreditCard className="shrink-0 text-[#C62828]" size={24} />
                                <h2
                                    id="payment-title"
                                    className="text-lg font-black text-[#3D2924] sm:text-xl"
                                >
                                    Secure Checkout
                                </h2>
                            </div>
                            <p className="mt-2 text-sm text-[#80675B]">
                                Complete your order with PizzaHub.
                            </p>
                        </div>
                        <div className="relative mt-6 overflow-hidden rounded-2xl bg-linear-to-br from-[#8B1E1E] via-[#C62828] to-[#F07818] p-4 text-white shadow-lg sm:p-6">
                            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border-20 border-white/10" />
                            <div className="absolute -bottom-16 right-16 h-40 w-40 rounded-full bg-white/10" />
                            <div className="relative flex items-center justify-between">
                                <span className="text-sm font-semibold tracking-widest">
                                    PIZZAHUB
                                </span>
                                <CreditCard size={30} />
                            </div>
                            <div className="relative mt-9">
                                <p className="text-xs text-white/75">
                                    DEMO CARD NUMBER
                                </p>
                                <p className="mt-2 wrap-break-words text-base font-semibold tracking-widest sm:text-xl">
                                    4242 4242 4242 4242
                                </p>
                            </div>
                            <div className="relative mt-6 flex items-end justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="text-[10px] text-white/75">
                                        CARD HOLDER
                                    </p>
                                    <p className="mt-1 wrap-break-words text-sm font-semibold uppercase">
                                        {user?.name || "PizzaHub Customer"}
                                    </p>
                                </div>
                                <div className="shrink-0">
                                    <p className="text-[10px] text-white/75">
                                        EXPIRES
                                    </p>
                                    <p className="mt-1 text-sm font-semibold">
                                        12/30
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs leading-5 text-blue-800">
                            This is a demo payment preview. No real card
                            details or money are processed.
                        </div>
                        <div className="mt-6 rounded-xl border border-[#F0DDCD] bg-[#FFF9F2] p-3 sm:p-4">
                            <p className="text-sm font-semibold text-[#80675B]">
                                Order Summary
                            </p>
                            <div className="mt-3 flex items-start justify-between gap-3">
                                <span className="min-w-0 wrap-break-words font-semibold text-[#3D2924]">
                                    {item.name}
                                </span>
                                <span className="shrink-0 font-bold text-[#8B1E1E]">
                                    {formatPrice(item.price)}
                                </span>
                            </div>
                            <div className="my-3 border-t border-[#EAD7C7]" />
                            <div className="flex items-center justify-between gap-3">
                                <span className="font-bold text-[#3D2924]">
                                    Total Amount
                                </span>
                                <span className="shrink-0 text-lg font-black text-[#C62828] sm:text-xl">
                                    {formatPrice(item.price)}
                                </span>
                            </div>
                        </div>
                        {orderError && (
                            <p className="mt-4 wrap-break-words rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {orderError}
                            </p>
                        )}
                        <button
                            type="button"
                            onClick={handleDemoPayment}
                            disabled={ordering}
                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 py-4 font-bold text-white transition hover:bg-[#8B1E1E] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {ordering ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    Processing Order...
                                </>
                            ) : (
                                <>
                                    <LockKeyhole size={19} />
                                    Pay {formatPrice(item.price)}
                                </>
                            )}
                        </button>
                        <p className="mt-4 flex flex-wrap items-center justify-center gap-2 text-center text-xs text-[#80675B]">
                            <ShieldCheck size={15} />
                            Demo checkout powered by PizzaHub
                        </p>
                    </div>
                </div>
            )}
            {showSuccessModal && (
                <div className="fixed inset-0 z-60 flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-4">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="success-title"
                        className="my-auto w-full max-w-md rounded-3xl bg-white p-5 text-center shadow-2xl sm:p-9"
                    >
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                            <CheckCircle2
                                size={48}
                                className="text-green-600"
                            />
                        </div>
                        <h2
                            id="success-title"
                            className="mt-6 text-xl font-black text-[#3D2924] sm:text-2xl"
                        >
                            Order Successful!
                        </h2>
                        <p className="mt-3 leading-7 text-[#80675B]">
                            Your order has been placed successfully.
                            Thank you for choosing PizzaHub!
                        </p>
                        <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-3 text-left sm:p-4">
                            <div className="flex items-start justify-between gap-3">
                                <span className="shrink-0 text-sm text-green-800">
                                    Order Item
                                </span>
                                <span className="min-w-0 wrap-break-words text-right font-semibold text-green-900">
                                    {item.name}
                                </span>
                            </div>
                            <div className="mt-3 flex items-center justify-between gap-3">
                                <span className="text-sm text-green-800">
                                    Total
                                </span>
                                <span className="shrink-0 text-lg font-black text-green-700">
                                    {formatPrice(item.price)}
                                </span>
                            </div>
                            <div className="mt-3 border-t border-green-200 pt-3 text-center text-sm font-semibold text-green-700">
                                Order saved successfully!
                            </div>
                        </div>
                        <Link
                            href="/dashboard/customer/orders"
                            onClick={() => setShowSuccessModal(false)}
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 py-3.5 font-bold text-white transition hover:bg-[#8B1E1E]"
                        >
                            View My Orders
                            <ArrowLeft className="rotate-180" size={18} />
                        </Link>
                        <button
                            type="button"
                            onClick={() => setShowSuccessModal(false)}
                            className="mt-3 w-full rounded-xl border border-[#EAD7C7] py-3 font-semibold text-[#8B1E1E] transition hover:bg-[#FFF9F2]"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};
const MenuDetailsPage = () => {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[70vh] items-center justify-center bg-[#FFF9F2]">
                    <Loader2 className="h-10 w-10 animate-spin text-[#C62828]" />
                </div>
            }
        >
            <MenuDetailsContent />
        </Suspense>
    );
};
export default MenuDetailsPage;
