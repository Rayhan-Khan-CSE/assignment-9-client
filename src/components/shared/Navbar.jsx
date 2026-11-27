"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Pizza } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-orange-100 bg-[#FFF9F2] shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-3">
                    {/* Pizza Icon */}
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C62828] text-white sm:h-12 sm:w-12">
                        <Pizza size={25} />
                    </div>

                    {/* Brand Name and Tagline */}
                    <div className="flex flex-col">
                        <span className="text-xl font-extrabold leading-tight tracking-tight text-[#8B1E1E] sm:text-2xl">
                            Pizza<span className="text-[#F07818]">Hub</span>
                        </span>

                        <span className="mt-1 text-[9px] font-bold uppercase tracking-wider text-[#E85D04] sm:text-[10px]">
                            Fresh Taste, Happy Moments
                        </span>
                    </div>
                </Link>
                <div className="hidden items-center gap-10 md:flex">
                    <Link
                        href="/"
                        className={`font-semibold transition-colors hover:text-[#C62828] ${pathname === "/" ? "text-[#C62828]" : "text-[#3D2924]"
                            }`}
                    >
                        Home
                    </Link>
                    <Link
                        href="/menu"
                        className={`font-semibold transition-colors hover:text-[#C62828] ${pathname.startsWith("/menu")
                            ? "text-[#C62828]"
                            : "text-[#3D2924]"
                            }`}
                    >
                        Browse Menu
                    </Link>
                </div>
                <div className="hidden items-center gap-3 md:flex">
                    <Link
                        href="/signin"
                        className="rounded-full border-2 border-[#C62828] px-6 py-2.5 font-semibold text-[#C62828] transition-all hover:bg-[#C62828] hover:text-white"
                    >
                        Sign In
                    </Link>
                    <Link
                        href="/signup"
                        className="rounded-full bg-[#E85D04] px-6 py-2.5 font-semibold text-white shadow-md transition-all hover:bg-[#C2410C]"
                    >
                        Sign Up
                    </Link>
                </div>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="rounded-lg p-2 text-[#8B1E1E] hover:bg-orange-100 md:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
            {isOpen && (
                <div className="border-t border-orange-100 bg-[#FFF9F2] px-5 py-5 md:hidden">
                    <div className="flex flex-col gap-5">
                        <Link
                            href="/"
                            onClick={() => setIsOpen(false)}
                            className={`font-semibold hover:text-[#C62828] ${pathname === "/" ? "text-[#C62828]" : "text-[#3D2924]"
                                }`}
                        >
                            Home
                        </Link>
                        <Link
                            href="/menu"
                            onClick={() => setIsOpen(false)}
                            className={`font-semibold hover:text-[#C62828] ${pathname.startsWith("/menu")
                                ? "text-[#C62828]"
                                : "text-[#3D2924]"
                                }`}
                        >
                            Browse Menu
                        </Link>
                        <div className="flex flex-col gap-3 border-t border-orange-100 pt-4">
                            <Link
                                href="/signin"
                                onClick={() => setIsOpen(false)}
                                className="rounded-full border-2 border-[#C62828] px-5 py-2.5 text-center font-semibold text-[#C62828] hover:bg-[#C62828] hover:text-white"
                            >
                                Sign In
                            </Link>
                            <Link
                                href="/signup"
                                onClick={() => setIsOpen(false)}
                                className="rounded-full bg-[#E85D04] px-5 py-2.5 text-center font-semibold text-white hover:bg-[#C2410C]"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};
export default Navbar;