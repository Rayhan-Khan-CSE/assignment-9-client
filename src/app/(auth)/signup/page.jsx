"use client";

import Image from "next/image";
import logo1 from "@/app/assets/Google.png"
// import { authClient, signUp } from "../../lib/auth-client";
import { useRouter } from "next/navigation";
import React from "react";
// import { toast } from "react-toastify";
import Link from "next/link";
import { Pizza } from "lucide-react";

const SignUpPage = () => {
    // const router = useRouter();

    // const onSubmit = async (e) => {
    //     e.preventDefault();

    //     const formData = new FormData(e.currentTarget);
    //     const user = Object.fromEntries(formData.entries());

    //     const name = String(user.name || "").trim();
    //     const email = String(user.email || "").trim();
    //     const password = String(user.password || "");
    //     const image = String(user.image || "").trim();
    //     const role = String(user.role || "");

    //     if (!name || !email || !password || !role) {
    //         toast.error("Please fill in all required fields!");
    //         return;
    //     }

    //     if (password.length < 6) {
    //         toast.error("Password must be at least 6 characters long!");
    //         return;
    //     }

    //     if (!/[A-Z]/.test(password)) {
    //         toast.error("Password must contain at least one uppercase letter!");
    //         return;
    //     }

    //     if (!/[a-z]/.test(password)) {
    //         toast.error("Password must contain at least one lowercase letter!");
    //         return;
    //     }

    //     if (role !== "customer" && role !== "vendor") {
    //         toast.error("Please select a valid account role!");
    //         return;
    //     }

    //     try {
    //         const { data, error } = await signUp.email({
    //             name,
    //             email,
    //             password,
    //             image: image || undefined,
    //             role,
    //         });

    //         if (error) {
    //             toast.error("Unable to create account. Please try again.");
    //             return;
    //         }

    //         if (data) {
    //             toast.success("Account created successfully!");
    //             router.push("/signin");
    //         }

    //     } catch (error) {
    //         toast.error("Something went wrong. Please try again.");
    //         console.error(error);
    //     }
    // };

    // const handleGoogleSignIn = async () => {
    //     try {
    //         await authClient.signIn.social({
    //             provider: "google",
    //             callbackURL: "/signup/complete",
    //         });
    //     } catch (error) {
    //         toast.error("Google sign in failed. Please try again.");
    //         console.error(error);
    //     }
    // };

    return (
        <div className="min-h-screen bg-[#FFF9F2] px-4 py-10 sm:px-6 lg:py-14">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center">
                <div className="mb-7 text-center">
                    <Link href="/" className="inline-flex items-center gap-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C62828] text-white">
                            <Pizza size={27} />
                        </div>
                        <span className="text-2xl font-extrabold text-[#8B1E1E]">
                            Pizza<span className="text-[#F07818]">Hub</span>
                        </span>
                    </Link>
                    <div className="mt-5">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#E85D04]">
                            Fresh Taste, Happy Moments
                        </p>
                        <h2 className="text-3xl font-black tracking-tight text-[#8B1E1E] sm:text-4xl">
                            Create Your Account
                        </h2>
                        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#765B50] sm:text-base">
                            Join PizzaHub and discover delicious pizzas.
                            Create your account and enjoy a fresh food experience.
                        </p>
                    </div>
                </div>
                <form
                    // onSubmit={onSubmit}
                    className="w-full max-w-lg">
                    <fieldset className="overflow-hidden rounded-3xl border border-[#F0DDCD] bg-white shadow-xl shadow-[#8B1E1E]/5">
                        <div className="border-b border-orange-100 bg-[#FFFCF8] px-6 py-6 sm:px-8">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-2xl font-extrabold text-[#8B1E1E]">
                                        Sign Up
                                    </h3>
                                    <p className="mt-2 text-sm text-[#80675B]">
                                        Create your PizzaHub account
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FCE9DC] text-2xl">
                                    🍕
                                </div>
                            </div>
                        </div>
                        <div className="px-6 py-7 sm:px-8 sm:py-8">
                            <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                                Full Name
                            </label>
                            <input
                                name="name"
                                type="text"
                                required
                                className="input h-12 w-full rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] pl-3 text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#C62828] focus:outline-none focus:ring-2 focus:ring-[#C62828]/10"
                                placeholder="Enter your full name"
                            />
                            <label className="mb-2 mt-5 block text-sm font-bold text-[#3D2924]">
                                Email Address
                            </label>
                            <input
                                name="email"
                                type="email"
                                required
                                className="input h-12 w-full rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] pl-3 text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#C62828] focus:outline-none focus:ring-2 focus:ring-[#C62828]/10"
                                placeholder="you@example.com"
                            />
                            <label className="mb-2 mt-5 block text-sm font-bold text-[#3D2924]">
                                Password
                            </label>
                            <input
                                name="password"
                                type="password"
                                required
                                className="input h-12 w-full rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] pl-3 text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#C62828] focus:outline-none focus:ring-2 focus:ring-[#C62828]/10"
                                placeholder="Create a strong password"
                            />
                            <div className="mt-3 rounded-xl bg-[#FFFCF8] p-4">
                                <p className="mb-2 text-sm font-bold text-[#8B1E1E]">
                                    Password Requirements
                                </p>
                                <div className="space-y-1 text-xs leading-5 text-[#80675B]">
                                    <p>• At least 6 characters long</p>
                                    <p>• At least one uppercase letter (A-Z)</p>
                                    <p>• At least one lowercase letter (a-z)</p>
                                </div>
                            </div>
                            <label className="mb-2 mt-5 block text-sm font-bold text-[#3D2924]">
                                Profile Image URL
                                <span className="ml-2 text-xs font-medium text-[#E85D04]">
                                    (Optional)
                                </span>
                            </label>
                            <input
                                name="image"
                                type="url"
                                className="input h-12 w-full rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] pl-3 text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#C62828] focus:outline-none focus:ring-2 focus:ring-[#C62828]/10"
                                placeholder="https://example.com/image.jpg"
                            />
                            <p className="mt-2 text-xs text-[#A38A7E]">
                                You can skip this field and add a profile image later.
                            </p>
                            <label className="mb-2 mt-5 block text-sm font-bold text-[#3D2924]">
                                Select Account Role
                            </label>
                            <select
                                name="role"
                                required
                                defaultValue=""
                                className="select h-12 w-full rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] pl-3 text-gray-700 outline-none focus:border-[#C62828] focus:outline-none focus:ring-2 focus:ring-[#C62828]/10"
                            >
                                <option value="" disabled>
                                    Choose your account type
                                </option>
                                <option value="customer">
                                    Customer
                                </option>
                                <option value="vendor">
                                    Vendor (Restaurant Owner)
                                </option>
                            </select>
                            <p className="mt-2 text-xs text-[#A38A7E]">
                                Select the account type that best describes you.
                            </p>
                            <button
                                type="submit"
                                className="btn mt-7 h-12 w-full rounded-xl border-none bg-[#C62828] text-base font-bold text-white shadow-md shadow-red-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8B1E1E] hover:shadow-lg"
                            >
                                Create My Account
                            </button>
                            <div className="divider my-6 text-xs font-semibold tracking-widest text-[#A38A7E]">
                                OR CONTINUE WITH
                            </div>
                            <button
                                type="button"
                                // onClick={handleGoogleSignIn}
                                className="btn h-12 w-full rounded-xl border border-[#EAD7C7] bg-white text-sm font-bold text-[#3D2924] transition-all duration-300 hover:border-[#C62828] hover:bg-[#FFFCF8]"
                            >
                                <div className="flex justify-center items-center gap-3">
                                    <Image
                                        src={logo1}
                                        height={20}
                                        width={20}
                                        alt="Google logo"
                                    />
                                    <p>Continue with Google</p>
                                </div>
                            </button>
                            <div className="mt-8 border-t border-[#F2E6DC] pt-6 text-center">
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
                        </div>
                    </fieldset>
                </form>
                <div className="mt-7 text-center">
                    <Link
                        href="/"
                        className="text-sm font-bold text-[#8B1E1E] transition-colors hover:text-[#E85D04]"
                    >
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};
export default SignUpPage;