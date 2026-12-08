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
    Store,
    UserRound,
    ArrowRight,
    Truck,
} from "lucide-react";
import logo1 from "@/app/assets/Google.png";
import { authClient, signUp } from "@/lib/auth-client";
import { toast } from "react-toastify";
const SignUpPage = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const password = String(formData.get("password") || "");
        const imageFile = formData.get("image");
        const role = String(formData.get("role") || "");
        if (!name || !email || !password || !role) {
            toast.error("Please fill in all required fields!");
            return;
        }
        if (password.length < 6) {
            toast.error("Password must be at least 6 characters long!");
            return;
        }
        if (!/[A-Z]/.test(password)) {
            toast.error("Password must contain at least one uppercase letter!");
            return;
        }
        if (!/[a-z]/.test(password)) {
            toast.error("Password must contain at least one lowercase letter!");
            return;
        }
        if (role !== "customer" && role !== "vendor") {
            toast.error("Please select a valid account role!");
            return;
        }
        if (imageFile && imageFile.size > 0) {
            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp",
            ];
            if (!allowedTypes.includes(imageFile.type)) {
                toast.error("Only JPG, PNG and WEBP images are allowed!");
                return;
            }
            if (imageFile.size > 5 * 1024 * 1024) {
                toast.error("Image size must be less than 5 MB!");
                return;
            }
        }
        try {
            setLoading(true);
            let imageUrl = "";
            if (imageFile && imageFile.size > 0) {
                const uploadFormData = new FormData();
                uploadFormData.append("image", imageFile);
                const uploadResponse = await fetch(
                    "/api/upload-image",
                    {
                        method: "POST",
                        body: uploadFormData,
                    }
                );
                const uploadResult = await uploadResponse.json();
                if (!uploadResponse.ok || !uploadResult.success) {
                    toast.error(
                        uploadResult.message || "Image upload failed!"
                    );
                    return;
                }
                imageUrl = uploadResult.imageUrl;
            }
            const { data, error } = await signUp.email({
                name,
                email,
                password,
                image: imageUrl || undefined,
                role,
            });
            if (error) {
                toast.error(
                    error.message || "Unable to create account!"
                );
                return;
            }
            if (data) {
                toast.success("Account created successfully!");

                router.push("/signin");
            }
        } catch (error) {
            console.error("Signup error:", error);
            toast.error("Something went wrong. Please try again!");
        } finally {
            setLoading(false);
        }
    };
    const handleGoogleSignIn = async () => {
        try {
            setGoogleLoading(true);
            const { error } = await authClient.signIn.social({
                provider: "google",
                callbackURL: "/signup/complete",
            });
            if (error) {
                toast.error("Google sign up failed. Please try again.");
                setGoogleLoading(false);
            }
        } catch (error) {
            toast.error("Google sign up failed. Please try again.");
            console.error(error);
            setGoogleLoading(false);
        }
    };
    return (
        <main className="min-h-screen bg-[#FFF9F2] px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            <div className="mx-auto grid w-full max-w-7xl overflow-hidden rounded-3xl border border-[#F0DDCD] bg-white shadow-2xl shadow-[#8B1E1E]/10 lg:grid-cols-2">
                <section className="relative flex flex-col overflow-hidden bg-[#8B1E1E] p-6 text-white sm:p-10 lg:min-h-180 lg:p-10 xl:p-12">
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
                    <div className="relative z-10 mt-12 max-w-lg sm:mt-14">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide backdrop-blur-sm">
                            <span className="h-2 w-2 rounded-full bg-[#FFB15C]" />
                            JOIN THE PIZZAHUB COMMUNITY
                        </div>
                        <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl xl:text-6xl">
                            Your Pizza.
                            <br />
                            Your Choice.
                            <br />
                            <span className="text-[#FFB15C]">
                                Your Moments.
                            </span>
                        </h2>
                        <p className="mt-4 max-w-md text-sm leading-7 text-orange-50 sm:text-base">
                            Create your PizzaHub account and explore a world
                            of delicious pizzas. Discover your favorites,
                            connect with local pizza shops, and make every
                            meal a special moment.
                        </p>
                        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                <Pizza
                                    size={23}
                                    className="mb-3 text-[#FFB15C]"
                                />
                                <p className="text-sm font-bold">
                                    Delicious Food
                                </p>
                                <p className="mt-1 text-xs text-orange-100">
                                    Explore pizza flavors
                                </p>
                            </div>
                            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                <Store
                                    size={23}
                                    className="mb-3 text-[#FFB15C]"
                                />
                                <p className="text-sm font-bold">
                                    Local Shops
                                </p>
                                <p className="mt-1 text-xs text-orange-100">
                                    Discover pizza stores
                                </p>
                            </div>
                            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                <Truck
                                    size={23}
                                    className="mb-3 text-[#FFB15C]"
                                />
                                <p className="text-sm font-bold">
                                    Easy Ordering
                                </p>
                                <p className="mt-1 text-xs text-orange-100">
                                    Enjoy simple ordering
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-5 lg:mt-auto lg:pt-6">
                        <div className="flex items-center gap-2 text-xs text-orange-100">
                            <ShieldCheck
                                size={18}
                                className="text-[#FFB15C]"
                            />
                            Your next favorite pizza awaits
                        </div>
                        <p className="text-xs text-orange-100">
                            © 2026 PizzaHub
                        </p>
                    </div>
                </section>
                <section className="flex items-center justify-center bg-[#FFFCF8] px-5 py-10 sm:px-10 lg:px-10 xl:px-14">
                    <div className="w-full max-w-md">
                        <div className="mb-7">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FCE9DC] text-[#C62828]">
                                <UserRound size={29} />
                            </div>
                            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E85D04]">
                                Get Started Today
                            </p>
                            <h2 className="text-3xl font-black tracking-tight text-[#8B1E1E] sm:text-4xl">
                                Create Your Account
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-[#80675B]">
                                Join PizzaHub and enjoy a fresh food experience.
                                Fill in your details to get started.
                            </p>
                        </div>
                        <form onSubmit={onSubmit}>
                            <div className="mb-4">
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-bold text-[#3D2924]"
                                >
                                    Full Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    required
                                    className="h-12.5 w-full rounded-xl border border-[#EAD7C7] bg-white px-4 text-sm text-[#3D2924] outline-none transition-all placeholder:text-[#B7A59B] focus:border-[#C62828] focus:ring-4 focus:ring-[#C62828]/10"
                                />
                            </div>
                            <div className="mb-4">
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
                                    className="h-12.5 w-full rounded-xl border border-[#EAD7C7] bg-white px-4 text-sm text-[#3D2924] outline-none transition-all placeholder:text-[#B7A59B] focus:border-[#C62828] focus:ring-4 focus:ring-[#C62828]/10"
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
                                        placeholder="Create a strong password"
                                        autoComplete="new-password"
                                        required
                                        className="h-12.5 w-full rounded-xl border border-[#EAD7C7] bg-white px-4 pr-12 text-sm text-[#3D2924] outline-none transition-all placeholder:text-[#B7A59B] focus:border-[#C62828] focus:ring-4 focus:ring-[#C62828]/10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#80675B] transition-colors hover:text-[#C62828]"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}

                                    </button>
                                </div>
                            </div>
                            <div className="mb-4 rounded-xl border border-[#F0DDCD] bg-[#FFF9F2] p-3">
                                <p className="mb-2 text-sm font-bold text-[#8B1E1E]">
                                    Password Requirements
                                </p>
                                <div className="space-y-1 text-xs leading-5 text-[#80675B]">
                                    <p>• At least 6 characters long</p>
                                    <p>• At least one uppercase letter (A-Z)</p>
                                    <p>• At least one lowercase letter (a-z)</p>

                                </div>
                            </div>
                            <div className="mb-4">
                                <div className="mb-4">
                                    <label
                                        htmlFor="image"
                                        className="mb-2 block text-sm font-bold text-[#3D2924]"
                                    >
                                        Profile Picture
                                        <span className="ml-2 text-xs font-medium text-[#E85D04]">
                                            (Optional)
                                        </span>
                                    </label>
                                    <input
                                        id="image"
                                        name="image"
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        className="h-12.5 w-full rounded-xl border border-[#EAD7C7] bg-white px-3 py-2 text-sm text-[#3D2924] file:mr-3 file:rounded-lg file:border-0 file:bg-[#FCE9DC] file:px-3 file:py-1 file:font-semibold file:text-[#C62828]"
                                    />
                                    <p className="mt-2 text-xs leading-5 text-[#A38A7E]">
                                        Upload JPG, PNG or WEBP. Maximum size 5 MB.
                                    </p>
                                </div>
                            </div>
                            <div className="mb-6">
                                <label
                                    htmlFor="role"
                                    className="mb-2 block text-sm font-bold text-[#3D2924]"
                                >
                                    Select Account Role
                                </label>
                                <select
                                    id="role"
                                    name="role"
                                    required
                                    defaultValue=""
                                    className="h-12.5 w-full rounded-xl border border-[#EAD7C7] bg-white px-4 text-sm text-[#80675B] outline-none transition-all focus:border-[#C62828] focus:ring-4 focus:ring-[#C62828]/10"
                                >
                                    <option value="" disabled>
                                        Choose your account type
                                    </option>
                                    <option value="customer">
                                        Customer
                                    </option>
                                    <option value="vendor">
                                        Vendor
                                    </option>
                                </select>
                                <p className="mt-2 text-xs leading-5 text-[#A38A7E]">
                                    Select the account type that best describes you.
                                </p>
                            </div>
                            <button
                                type="submit"
                                disabled={loading || googleLoading}
                                className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 text-sm font-extrabold text-white shadow-lg shadow-[#C62828]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8B1E1E] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Creating Account..." : "Create My Account"}
                                {!loading && <ArrowRight size={18} />}
                            </button>
                            <div className="my-6 flex items-center gap-4">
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
                                className="flex h-12.5 w-full items-center justify-center gap-3 rounded-xl border border-[#EAD7C7] bg-white text-sm font-bold text-[#3D2924] transition-all duration-300 hover:border-[#C62828] hover:bg-[#FFF9F2] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Image
                                    src={logo1}
                                    width={21}
                                    height={21}
                                    alt="Google logo"
                                />
                                {googleLoading
                                    ? "Connecting..."
                                    : "Continue with Google"}

                            </button>
                        </form>
                        <div className="mt-7 border-t border-[#F0DDCD] pt-6 text-center">
                            <p className="text-sm text-[#80675B]">
                                Already have an account?{" "}
                                <Link
                                    href="/signin"
                                    className="font-extrabold text-[#C62828] transition-colors hover:text-[#E85D04] hover:underline"
                                >
                                    Sign In
                                </Link>
                            </p>
                        </div>
                        <div className="mt-5 text-center">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 text-sm font-bold text-[#8B1E1E] transition-colors hover:text-[#E85D04]"
                            >
                                <ArrowRight size={16} className="rotate-180" />
                                Back to Homepage
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};
export default SignUpPage;
