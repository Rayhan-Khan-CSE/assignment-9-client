
"use client";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import {
    UserRound,
    LayoutDashboard,
    Settings,
    LogOut,
    ChevronDown,
} from "lucide-react";

const UserDetails = () => {
    const { data: session } = authClient.useSession();
    const user = session?.user;

    const router = useRouter();

    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSignOut = async () => {
        if (loading) return;

        try {
            setLoading(true);

            await authClient.signOut();

            setOpen(false);

            toast.success("Signed out successfully!");

            router.push("/signin");
            router.refresh();

        } catch (error) {
            console.error("Logout error:", error);
            toast.error("Logout failed! Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const closeDropdown = () => {
        setOpen(false);
    };

    return (
        <div className="flex items-center">
            {user ? (
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        aria-label="Open profile menu"
                        className="group flex items-center gap-2 rounded-full border border-[#F0DDCD] bg-white py-1.5 pl-1.5 pr-2.5 shadow-sm transition-all duration-200 hover:border-[#C62828]/40 hover:shadow-md dark:border-gray-600 dark:bg-gray-800 sm:gap-3 sm:pr-3"
                    >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#FCE9DC] bg-[#FFF9F2] dark:border-gray-600 dark:bg-gray-700 sm:h-10 sm:w-10">
                            {user.image ? (
                                <Image
                                    src={user.image}
                                    alt="Profile picture"
                                    width={40}
                                    height={40}
                                    className="h-full w-full object-cover"
                                    unoptimized
                                />
                            ) : (
                                <UserRound className="h-6 w-6 text-[#C62828]" />
                            )}
                        </div>

                        <span className="hidden max-w-28 truncate text-sm font-semibold text-[#8B1E1E] dark:text-gray-100 sm:block">
                            {user.name || "My Account"}
                        </span>

                        <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#8B1E1E] transition-transform duration-200 dark:text-gray-200 ${
                                open ? "rotate-180" : ""
                            }`}
                        />
                    </button>

                    {open && (
                        <>
                            <button
                                type="button"
                                aria-label="Close profile menu"
                                onClick={closeDropdown}
                                className="fixed inset-0 z-40 cursor-default"
                            />

                            <div className="absolute right-0 top-full z-50 mt-3 w-[min(17rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#F0DDCD] bg-white shadow-xl shadow-[#8B1E1E]/10 dark:border-gray-600 dark:bg-gray-800">

                                <div className="bg-linear-to-r from-[#8B1E1E] to-[#C62828] px-4 py-5 sm:px-5">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/70 bg-[#FFF9F2]">
                                            {user.image ? (
                                                <Image
                                                    src={user.image}
                                                    alt="Profile picture"
                                                    width={48}
                                                    height={48}
                                                    className="h-full w-full object-cover"
                                                    unoptimized
                                                />
                                            ) : (
                                                <UserRound className="h-7 w-7 text-[#C62828]" />
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="truncate text-sm font-bold text-white">
                                                {user.name || "PizzaHub User"}
                                            </h3>

                                            <p className="mt-1 break-all text-xs text-white/80">
                                                {user.email}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1 p-2.5">
                                    <Link
                                        href={`/dashboard/${user?.role || "customer"}`}
                                        onClick={closeDropdown}
                                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#765B50] transition-all duration-200 hover:bg-[#FCE9DC] hover:text-[#C62828] dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:text-red-300"
                                    >
                                        <LayoutDashboard className="h-5 w-5 text-[#E85D04]" />
                                        Dashboard
                                    </Link>

                                    <Link
                                        href="/profile"
                                        onClick={closeDropdown}
                                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#765B50] transition-all duration-200 hover:bg-[#FCE9DC] hover:text-[#C62828] dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:text-red-300"
                                    >
                                        <Settings className="h-5 w-5 text-[#E85D04]" />
                                        Profile Settings
                                    </Link>
                                </div>

                                <div className="border-t border-[#F0DDCD] p-2.5 dark:border-gray-600">
                                    <button
                                        type="button"
                                        onClick={handleSignOut}
                                        disabled={loading}
                                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition-all duration-200 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 dark:text-red-400 dark:hover:bg-gray-700"
                                    >
                                        <LogOut className="h-5 w-5" />
                                        {loading ? "Signing out..." : "Logout"}
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            ) : (
                <div className="flex items-center gap-2 sm:gap-3">
                    <Link
                        href="/signin"
                        className="rounded-full border border-[#C62828] px-3 py-2 text-xs font-semibold text-[#C62828] transition-all duration-200 hover:bg-[#C62828] hover:text-white dark:border-red-400 dark:text-red-300 sm:px-5 sm:text-sm"
                    >
                        Sign In
                    </Link>

                    <Link
                        href="/signup"
                        className="rounded-full bg-[#C62828] px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#8B1E1E] hover:shadow-md sm:px-5 sm:text-sm"
                    >
                        Sign Up
                    </Link>
                </div>
            )}
        </div>
    );
};

export default UserDetails;
