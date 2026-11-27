
"use client"

import Image from "next/image";
import logo1 from "@/app/assets/Google.png"
// import { authClient, signIn } from "../../lib/auth-client";
import { redirect } from "next/navigation";
// import { toast } from "react-toastify";
import Link from "next/link";
import { Pizza } from "lucide-react";

const SignInPage = () => {
    // const onSubmit = async (e) => {
    //     e.preventDefault();
    //     const formData = new FormData(e.target);
    //     const user = Object.fromEntries(formData.entries());
    //     console.log(user);

    //     const { data, error } = await signIn.email({
    //         email: user.email,
    //         password: user.password
    //     });

    //     if (data) {
    //         toast.success('You have signed in successfully!');
    //         redirect("/");
    //     }

    //     if (error) {
    //         toast.error('Incorrect email or password!');
    //     }
    // }

    // const handleGoogleSignIn = async () => {
    //     const data = await authClient.signIn.social({
    //         provider: "google",
    //     });
    //     console.log(data);
    // }

    return (
        <div className="min-h-screen bg-[#FFF9F2] px-4 py-12 sm:px-6 lg:py-16">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center">
                <div className="mb-6 text-center">
                    <Link href="/" className="mb-3 inline-flex items-center gap-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C62828] text-white">
                        <Pizza size={27} />
                    </div>
                    <span className="text-2xl font-extrabold text-[#8B1E1E]">
                        Pizza<span className="text-[#F07818]">Hub</span>
                    </span>
                    </Link>
                    <div className="mt-5">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#E85D04]">
                            A Taste Worth Coming Back To
                        </p>
                        <h2 className="text-4xl font-black tracking-tight text-[#8B1E1E] sm:text-5xl">
                            Welcome Back.
                        </h2>
                        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#765B50] sm:text-base">
                            Your favorite flavors are waiting for you.
                            Sign in and make your next pizza moment special.
                        </p>
                    </div>
                </div>
                <form
                    // onSubmit={onSubmit}
                    className="w-full max-w-md">
                    <fieldset className="overflow-hidden rounded-3xl border border-[#F0DDCD] bg-white shadow-xl shadow-[#8B1E1E]/5">
                        <div className="border-b border-orange-100 bg-[#FFFCF8] px-6 py-6 sm:px-8">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-2xl font-extrabold text-[#8B1E1E]">
                                        Sign In
                                    </h3>
                                    <p className="mt-2 text-sm text-[#80675B]">
                                        Access your PizzaHub account
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FCE9DC] text-2xl">
                                    🍽️
                                </div>
                            </div>
                        </div>
                        <div className="px-6 py-7 sm:px-8 sm:py-8">
                            <label className="mb-2 block text-sm font-bold text-[#3D2924]">
                                Email Address
                            </label>
                            <input
                                name="email"
                                type="email"
                                className="input pl-3 h-12 w-full rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#C62828] focus:outline-none focus:ring-2 focus:ring-[#C62828]/10"
                                placeholder="you@example.com"
                                required
                            />
                            <label className="mb-2 mt-6 block text-sm font-bold text-[#3D2924]">
                                Password
                            </label>
                            <input
                                name="password"
                                type="password"
                                className="input pl-3 h-12 w-full rounded-xl border border-[#EAD7C7] bg-[#FFFCF8] text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#C62828] focus:outline-none focus:ring-2 focus:ring-[#C62828]/10"
                                placeholder="Enter your password"
                                required
                            />
                            <button
                                type="submit"
                                className="btn mt-8 h-13 w-full rounded-xl border-none bg-[#C62828] text-base font-bold text-white shadow-md shadow-red-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#8B1E1E] hover:shadow-lg"
                            >
                                Sign In to Your Account
                            </button>
                            <div className="divider my-6 text-xs font-semibold tracking-widest text-[#A38A7E]">
                                OR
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
                                    New to PizzaHub?{" "}
                                    <Link
                                        href="/signup"
                                        className="font-extrabold text-[#C62828] transition-colors hover:text-[#E85D04] hover:underline"
                                    >
                                        Create an Account
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </fieldset>
                </form>
                <div className="mt-8 text-center">

                    <Link
                        href="/"
                        className="text-sm font-bold text-[#8B1E1E] transition-colors hover:text-[#E85D04]"
                    >
                        ← Explore PizzaHub
                    </Link>
                </div>
            </div>
        </div>
    );
};
export default SignInPage;
