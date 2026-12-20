
"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Pizza, Sun, Moon } from "lucide-react";
import UserDetails from "./UserDetails";

// Get saved theme
const getSavedTheme = () => {
    if (typeof window === "undefined") {
        return false;
    }

    return localStorage.getItem("pizzahub-theme") === "dark";
};

const NavbarContent = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isDark, setIsDark] = useState(getSavedTheme);

    const pathname = usePathname();

    // Toggle Dark / Light Mode
    const toggleTheme = () => {
        const newTheme = !isDark;

        setIsDark(newTheme);

        if (newTheme) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("pizzahub-theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("pizzahub-theme", "light");
        }
    };

    const themeButton = (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark and light mode"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 bg-white text-[#C62828] transition hover:bg-orange-100 dark:border-gray-600 dark:bg-gray-800 dark:text-yellow-300 dark:hover:bg-gray-700"
        >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
    );

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-orange-100 bg-[#FFF9F2] shadow-sm dark:border-gray-700 dark:bg-gray-900">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-2 sm:gap-3"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C62828] text-white sm:h-12 sm:w-12">
                        <Pizza size={25} />
                    </div>

                    <div className="flex flex-col">
                        <span className="text-xl font-extrabold leading-tight tracking-tight text-[#8B1E1E] dark:text-red-300 sm:text-2xl">
                            Pizza<span className="text-[#F07818]">Hub</span>
                        </span>

                        <span className="mt-1 text-[9px] font-bold uppercase tracking-wider text-[#E85D04] sm:text-[10px]">
                            Fresh Taste, Happy Moments
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-10 md:flex">

                    <Link
                        href="/"
                        className={`font-semibold transition-colors hover:text-[#C62828] dark:hover:text-red-300 ${
                            pathname === "/"
                                ? "text-[#C62828] dark:text-red-300"
                                : "text-[#3D2924] dark:text-gray-200"
                        }`}
                    >
                        Home
                    </Link>

                    <Link
                        href="/menu"
                        className={`font-semibold transition-colors hover:text-[#C62828] dark:hover:text-red-300 ${
                            pathname.startsWith("/menu")
                                ? "text-[#C62828] dark:text-red-300"
                                : "text-[#3D2924] dark:text-gray-200"
                        }`}
                    >
                        Browse Menu
                    </Link>

                </div>

                {/* User Details and Theme */}
                <div className="hidden items-center gap-3 md:flex">
                    {themeButton}
                    <UserDetails />
                </div>

                {/* Mobile Buttons */}
                <div className="flex items-center gap-2 md:hidden">

                    {themeButton}

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="rounded-lg p-2 text-[#8B1E1E] hover:bg-orange-100 dark:text-red-300 dark:hover:bg-gray-800"
                        aria-label="Toggle navigation menu"
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>

                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="border-t border-orange-100 bg-[#FFF9F2] px-5 py-5 dark:border-gray-700 dark:bg-gray-900 md:hidden">

                    <div className="flex flex-col gap-5">

                        <Link
                            href="/"
                            onClick={() => setIsOpen(false)}
                            className={`font-semibold ${
                                pathname === "/"
                                    ? "text-[#C62828] dark:text-red-300"
                                    : "text-[#3D2924] dark:text-gray-200"
                            }`}
                        >
                            Home
                        </Link>

                        <Link
                            href="/menu"
                            onClick={() => setIsOpen(false)}
                            className={`font-semibold ${
                                pathname.startsWith("/menu")
                                    ? "text-[#C62828] dark:text-red-300"
                                    : "text-[#3D2924] dark:text-gray-200"
                            }`}
                        >
                            Browse Menu
                        </Link>

                        <UserDetails />

                    </div>
                </div>
            )}

        </nav>
    );
};

const Navbar = () => {
    return (
        <Suspense
            fallback={
                <nav className="sticky top-0 z-50 h-20 w-full border-b border-orange-100 bg-[#FFF9F2] shadow-sm dark:border-gray-700 dark:bg-gray-900" />
            }
        >
            <NavbarContent />
        </Suspense>
    );
};

export default Navbar;
