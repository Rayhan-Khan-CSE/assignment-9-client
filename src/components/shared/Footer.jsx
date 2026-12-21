
import { ArrowRight, Mail, MapPin, Phone, Pizza } from "lucide-react";
import Link from "next/link";
import {
    FaFacebookF,
    FaInstagram,
    FaXTwitter,
} from "react-icons/fa6";
const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Menu", href: "/menu" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
];
const Footer = () => {
    return (
        <footer className="w-full min-w-0 overflow-hidden border-t border-[#F0DDCD] bg-[#FFF9F2]">
            <div className="mx-auto w-full max-w-7xl px-4 pt-10 pb-6 sm:px-6 sm:pt-12 sm:pb-8 md:px-8 lg:px-10 lg:pt-14">
                <div className="grid min-w-0 grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-8">
                    <div className="min-w-0 lg:col-span-1">
                        <Link
                            href="/"
                            className="mb-5 inline-flex max-w-full items-center gap-3"
                        >
                            <div className="shrink-0 rounded-xl bg-[#C62828] p-3">
                                <Pizza className="h-8 w-8 text-white" />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-2xl font-bold text-[#8B1E1E]">
                                    Pizza<span className="text-[#F07818]">Hub</span>
                                </h2>
                                <p className="text-[10px] font-semibold tracking-[2px] text-[#E85D04] uppercase">
                                    Fresh Taste, Happy Moments
                                </p>
                            </div>
                        </Link>
                        <p className="max-w-xs text-sm leading-7 text-[#765B50]">
                            Bringing happiness to your table, one delicious
                            slice at a time. Enjoy freshly prepared pizzas
                            made with love and delivered to your doorstep.
                        </p>
                        <div className="mt-6 flex items-center gap-3">
                            <Link
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F0DDCD] bg-white text-[#8B1E1E] transition-all duration-300 hover:border-[#C62828] hover:bg-[#C62828] hover:text-white"
                            >
                                <FaFacebookF size={18} />
                            </Link>
                            <Link
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F0DDCD] bg-white text-[#8B1E1E] transition-all duration-300 hover:border-[#C62828] hover:bg-[#C62828] hover:text-white"
                            >
                                <FaInstagram size={18} />
                            </Link>
                            <Link
                                href="https://x.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X (Twitter)"
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F0DDCD] bg-white text-[#8B1E1E] transition-all duration-300 hover:border-[#C62828] hover:bg-[#C62828] hover:text-white"
                            >
                                <FaXTwitter size={17} />
                            </Link>
                        </div>
                    </div>
                    <div className="min-w-0">
                        <h3 className="mb-5 text-lg font-bold text-[#3D2924]">
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="group flex items-center gap-2 text-sm text-[#765B50] transition-colors duration-300 hover:text-[#C62828]"
                                    >
                                        <ArrowRight
                                            size={14}
                                            className="shrink-0 text-[#F07818] transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="min-w-0">
                        <h3 className="mb-5 text-lg font-bold text-[#3D2924]">
                            Contact Us
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#F07818]" />
                                <p className="min-w-0 wrap-break-words text-sm leading-6 text-[#765B50]">
                                    Dhaka, Bangladesh
                                </p>
                            </div>
                            <div className="flex items-start gap-3">
                                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F07818]" />
                                <Link
                                    href="tel:+8801234567890"
                                    className="min-w-0 wrap-break-words text-sm text-[#765B50] transition-colors hover:text-[#C62828]"
                                >
                                    +880 1234-567890
                                </Link>
                            </div>
                            <div className="flex items-start gap-3">
                                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F07818]" />
                                <Link
                                    href="mailto:support@pizzahub.com"
                                    className="min-w-0 break-all text-sm text-[#765B50] transition-colors hover:text-[#C62828]"
                                >
                                    support@pizzahub.com
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="min-w-0">
                        <h3 className="mb-5 text-lg font-bold text-[#3D2924]">
                            Stay Connected
                        </h3>
                        <p className="mb-5 text-sm leading-7 text-[#765B50]">
                            Craving something delicious? Explore our menu
                            and discover your next favorite pizza!
                        </p>
                        <Link
                            href="/menu"
                            className="inline-flex max-w-full items-center justify-center gap-2 rounded-lg bg-[#C62828] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#8B1E1E] hover:shadow-md"
                        >
                            Explore Menu
                            <ArrowRight size={16} className="shrink-0" />
                        </Link>
                    </div>
                </div>
                <div className="mt-10 border-t border-[#EAD7C7] pt-6 sm:mt-12">
                    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                        <p className="text-center text-xs text-[#80675B] sm:text-sm">
                            © 2026 PizzaHub. All rights reserved.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs sm:text-sm">
                            <Link
                                href="/privacy-policy"
                                className="text-[#80675B] transition-colors hover:text-[#C62828]"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="/terms"
                                className="text-[#80675B] transition-colors hover:text-[#C62828]"
                            >
                                Terms & Conditions
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
export default Footer;
