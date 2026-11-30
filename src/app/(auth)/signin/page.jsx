"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Pizza,
    Eye,
    EyeOff,
    ShieldCheck,
    Clock,
    Truck,
    ArrowRight,
} from "lucide-react";
import logo1 from "@/app/assets/Google.png";
import { authClient, signIn } from "@/lib/auth-client";
import { toast } from "react-toastify";
const SignInPage = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const user = Object.fromEntries(formData.entries());
        try {
            setLoading(true);
            const { data, error } = await signIn.email({
                email: user.email,
                password: user.password,
            });
            if (error) {
                toast.error(error.message || "Incorrect email or password!");
                return;
            }
            if (data) {
                toast.success("Welcome back to PizzaHub!");
                router.push("/");
            }
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };
    const handleGoogleSignIn = async () => {
        try {
            setGoogleLoading(true);
            const { error } = await authClient.signIn.social({
                provider: "google",
                callbackURL: "/",
            });
            if (error) {
                toast.error("Google sign in failed. Please try again.");
                setGoogleLoading(false);
            }
        } catch (error) {
            toast.error("Unable to connect with Google.");
            console.error(error);
            setGoogleLoading(false);
        }
    };
    return (
        <main className="min-h-screen bg-[#FFF9F2] px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            <div className="mx-auto grid w-full max-w-7xl overflow-hidden rounded-3xl border border-[#F0DDCD] bg-white shadow-2xl shadow-[#8B1E1E]/10 lg:min-h-180 lg:grid-cols-2">
                <section className="relative flex min-h-105 flex-col justify-between overflow-hidden bg-[#8B1E1E] p-6 text-white sm:p-10 lg:min-h-180 lg:p-12">
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-40"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1513104890138-7c749659a591?q=85&w=1400&auto=format&fit=crop')",
                        }}
                    />
                    <div className="absolute inset-0 bg-linear-to-br from-[#5E1010]/95 via-[#8B1E1E]/80 to-[#C62828]/70" />
                    <div className="absolute -right-24 top-20 h-72 w-72 rounded-full border-35 border-white/5" />
                    <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-40 border-orange-300/10" />
                    <div className="relative z-10">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#C62828] shadow-lg">
                                <Pizza size={29} />
                            </div>
                            <div>
                                <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
                                    Pizza<span className="text-[#FFB15C]">Hub</span>
                                </h1>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-100">
                                    Fresh Taste, Happy Moments
                                </p>
                            </div>
                        </Link>
                    </div>
                    <div className="relative z-10 my-10 max-w-lg">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide backdrop-blur-sm">
                            <span className="h-2 w-2 rounded-full bg-[#FFB15C]" />
                            YOUR FAVORITE PIZZA DESTINATION
                        </div>
                        <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl xl:text-6xl">
                            Good Food.
                            <br />
                            Good Mood.
                            <br />
                            <span className="text-[#FFB15C]">
                                Great Moments.
                            </span>
                        </h2>
                        <p className="mt-6 max-w-md text-sm leading-7 text-orange-50 sm:text-base">
                            Welcome to PizzaHub! Discover delicious pizzas,
                            explore your favorite flavors, and enjoy a
                            wonderful food experience with every order.
                        </p>
                        <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                <Pizza size={23} className="mb-3 text-[#FFB15C]" />
                                <p className="text-sm font-bold">Fresh Pizza</p>
                                <p className="mt-1 text-xs text-orange-100">
                                    Quality ingredients
                                </p>
                            </div>
                            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                <Truck size={23} className="mb-3 text-[#FFB15C]" />
                                <p className="text-sm font-bold">Easy Ordering</p>
                                <p className="mt-1 text-xs text-orange-100">
                                    Simple experience
                                </p>
                            </div>
                            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                <Clock size={23} className="mb-3 text-[#FFB15C]" />
                                <p className="text-sm font-bold">Quick Service</p>
                                <p className="mt-1 text-xs text-orange-100">
                                    Save your time
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-5">
                        <div className="flex items-center gap-2 text-xs text-orange-100">
                            <ShieldCheck size={18} className="text-[#FFB15C]" />
                            A delightful pizza experience
                        </div>
                        <p className="text-xs text-orange-100">
                            © 2026 PizzaHub
                        </p>
                    </div>
                </section>
                <section className="flex items-center justify-center bg-[#FFFCF8] px-5 py-10 sm:px-10 lg:px-12 xl:px-16">
                    <div className="w-full max-w-md">
                        <div className="mb-8">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FCE9DC] text-[#C62828]">
                                <Pizza size={30} />
                            </div>
                            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E85D04]">
                                Welcome Back
                            </p>
                            <h2 className="text-3xl font-black tracking-tight text-[#8B1E1E] sm:text-4xl">
                                Sign In to PizzaHub
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-[#80675B]">
                                Enter your details below to access your account
                                and continue your delicious journey.
                            </p>
                        </div>
                        <form onSubmit={onSubmit}>
                            <div className="mb-5">
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-bold text-[#3D2924]"
                                >
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                    className="h-13 w-full rounded-xl border border-[#EAD7C7] bg-white px-4 text-sm text-[#3D2924] outline-none transition-all placeholder:text-[#B7A59B] focus:border-[#C62828] focus:ring-4 focus:ring-[#C62828]/10"
                                />
                            </div>
                            <div className="mb-3">
                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-sm font-bold text-[#3D2924]"
                                >
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                        className="h-13 w-full rounded-xl border border-[#EAD7C7] bg-white px-4 pr-12 text-sm text-[#3D2924] outline-none transition-all placeholder:text-[#B7A59B] focus:border-[#C62828] focus:ring-4 focus:ring-[#C62828]/10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#80675B] transition-colors hover:text-[#C62828]"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                </div>
                            </div>
                            <div className="mb-7 flex justify-end">
                                <Link
                                    href="/forgot-password"
                                    className="text-sm font-bold text-[#C62828] transition-colors hover:text-[#E85D04] hover:underline"
                                >
                                    Forgot Password?
                                </Link>
                            </div>
                            <button
                                type="submit"
                                disabled={loading || googleLoading}
                                className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 text-sm font-extrabold text-white shadow-lg shadow-[#C62828]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8B1E1E] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Signing In..." : "Sign In to Your Account"}

                                {!loading && <ArrowRight size={18} />}
                            </button>
                            <div className="my-7 flex items-center gap-4">
                                <div className="h-px flex-1 bg-[#EAD7C7]" />
                                <span className="text-xs font-bold tracking-widest text-[#A38A7E]">
                                    OR CONTINUE WITH
                                </span>
                                <div className="h-px flex-1 bg-[#EAD7C7]" />
                            </div>
                            <button
                                type="button"
                                onClick={handleGoogleSignIn}
                                disabled={loading || googleLoading}
                                className="flex h-13 w-full items-center justify-center gap-3 rounded-xl border border-[#EAD7C7] bg-white text-sm font-bold text-[#3D2924] transition-all duration-300 hover:border-[#C62828] hover:bg-[#FFF9F2] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Image
                                    src={logo1}
                                    width={21}
                                    height={21}
                                    alt="Google"
                                />
                                {googleLoading ? "Connecting..." : "Continue with Google"}
                            </button>
                        </form>
                        <div className="mt-8 border-t border-[#F0DDCD] pt-7 text-center">
                            <p className="text-sm text-[#80675B]">
                                New to PizzaHub?{" "}
                                <Link
                                    href="/signup"
                                    className="font-extrabold text-[#C62828] transition-colors hover:text-[#E85D04] hover:underline"
                                >
                                    Create an Account
                                </Link>
                            </p>
                        </div>
                        <div className="mt-6 text-center">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 text-sm font-bold text-[#8B1E1E] transition-colors hover:text-[#E85D04]"
                            >
                                <ArrowRight className="rotate-180" size={16} />
                                Back to Homepage
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};
export default SignInPage;
