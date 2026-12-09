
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
        <footer className="bg-[#FFF9F2] border-t border-[#F0DDCD]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-flex items-center gap-3 mb-5">
                            <div className="bg-[#C62828] p-3 rounded-xl">
                                <Pizza className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-[#8B1E1E]">
                                    Pizza<span className="text-[#F07818]">Hub</span>
                                </h2>
                                <p className="text-[10px] font-semibold tracking-[2px] text-[#E85D04] uppercase">
                                    Fresh Taste, Happy Moments
                                </p>
                            </div>
                        </Link>
                        <p className="text-sm text-[#765B50] leading-7 max-w-xs">
                            Bringing happiness to your table, one delicious
                            slice at a time. Enjoy freshly prepared pizzas
                            made with love and delivered to your doorstep.
                        </p>
                        <div className="flex items-center gap-3 mt-6">
                            <Link
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-[#F0DDCD] text-[#8B1E1E] hover:bg-[#C62828] hover:text-white hover:border-[#C62828] transition-all duration-300"
                            >
                                <FaFacebookF size={18} />
                            </Link>
                            <Link
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-[#F0DDCD] text-[#8B1E1E] hover:bg-[#C62828] hover:text-white hover:border-[#C62828] transition-all duration-300"
                            >
                                <FaInstagram size={18} />
                            </Link>
                            <Link
                                href="https://x.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X (Twitter)"
                                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-[#F0DDCD] text-[#8B1E1E] hover:bg-[#C62828] hover:text-white hover:border-[#C62828] transition-all duration-300"
                            >
                                <FaXTwitter size={17} />
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-[#3D2924] mb-5">
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="group flex items-center gap-2 text-sm text-[#765B50] hover:text-[#C62828] transition-colors duration-300"
                                    >
                                        <ArrowRight
                                            size={14}
                                            className="text-[#F07818] group-hover:translate-x-1 transition-transform duration-300"
                                        />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-[#3D2924] mb-5">
                            Contact Us
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-[#F07818] shrink-0 mt-1" />
                                <p className="text-sm text-[#765B50] leading-6">
                                    Dhaka, Bangladesh
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-[#F07818] shrink-0" />
                                <a
                                    href="tel:+8801234567890"
                                    className="text-sm text-[#765B50] hover:text-[#C62828] transition-colors"
                                >
                                    +880 1234-567890
                                </a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-[#F07818] shrink-0" />
                                <a
                                    href="mailto:support@pizzahub.com"
                                    className="text-sm text-[#765B50] hover:text-[#C62828] transition-colors break-all"
                                >
                                    support@pizzahub.com
                                </a>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-[#3D2924] mb-5">
                            Stay Connected
                        </h3>
                        <p className="text-sm text-[#765B50] leading-7 mb-5">
                            Craving something delicious? Explore our menu
                            and discover your next favorite pizza!
                        </p>
                        <Link
                            href="/menu"
                            className="inline-flex items-center gap-2 bg-[#C62828] hover:bg-[#8B1E1E] text-white text-sm font-semibold px-5 py-3 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
                        >
                            Explore Menu
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
                <div className="border-t border-[#EAD7C7] mt-12 pt-6">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-xs sm:text-sm text-[#80675B] text-center">
                            © 2026 PizzaHub. All rights reserved.
                        </p>
                        <div className="flex items-center gap-5 text-xs sm:text-sm">
                            <Link
                                href="/privacy-policy"
                                className="text-[#80675B] hover:text-[#C62828] transition-colors"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="/terms"
                                className="text-[#80675B] hover:text-[#C62828] transition-colors"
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
