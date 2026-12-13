"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { toast } from "react-toastify";
import {
    Pizza,
    UserRound,
    Mail,
    Camera,
    LogOut,
    Save,
    ShieldCheck,
    Loader2,
    ArrowRight,
    Upload,
    X,
} from "lucide-react";


const ProfileSettings = () => {
    const router = useRouter();

    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const [updating, setUpdating] = useState(false);
    const [signingOut, setSigningOut] = useState(false);

    const [selectedFile, setSelectedFile] = useState(null);
    const [previewImage, setPreviewImage] = useState("");

    // Select Profile Image
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image!");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5 MB!");
            return;
        }

        setSelectedFile(file);

        const previewUrl = URL.createObjectURL(file);
        setPreviewImage(previewUrl);
    };

    // Remove Selected Image
    const handleRemoveImage = () => {
        setSelectedFile(null);
        setPreviewImage("");

        const fileInput = document.getElementById("image");
        if (fileInput) fileInput.value = "";
    };

    // Update Profile
    const handleUpdateUser = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const name = formData.get("name")?.trim();

        if (!name) {
            toast.error("Please enter your name!");
            return;
        }

        try {
            setUpdating(true);

            let imageUrl = user.image || "";

            // Upload Image to ImgBB through Backend
            if (selectedFile) {
                const uploadData = new FormData();
                uploadData.append("image", selectedFile);

                const uploadResult = await apiFetch(
                    "/profile/upload-image",
                    {
                        method: "POST",
                        body: uploadData,
                    }
                );

                imageUrl = uploadResult.url;

                if (!imageUrl) {
                    throw new Error("Image upload failed!");
                }
            }

            // Update Better Auth User
            const { error } = await authClient.updateUser({
                name,
                ...(selectedFile ? { image: imageUrl } : {}),
            });

            if (error) {
                throw new Error(
                    error.message || "Failed to update profile!"
                );
            }

            toast.success("Profile updated successfully!");

            setSelectedFile(null);
            setPreviewImage("");

            // Refresh session and profile data
            router.refresh();
        } catch (error) {
            console.error("Profile update error:", error);
            toast.error(error.message || "Failed to update profile!");
        } finally {
            setUpdating(false);
        }
    };

    // Sign Out
    const handleSignOut = async () => {
        try {
            setSigningOut(true);

            const { error } = await authClient.signOut();

            if (error) {
                toast.error("Sign out failed. Please try again!");
                return;
            }

            toast.success("Signed out successfully!");
            router.replace("/signin");
        } catch (error) {
            console.error("Sign out error:", error);
            toast.error("Unable to sign out!");
        } finally {
            setSigningOut(false);
        }
    };

    // Loading
    if (isPending) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#FFF9F2]">
                <Loader2 className="h-10 w-10 animate-spin text-[#C62828]" />
            </div>
        );
    }

    // Not Logged In
    if (!user) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#FFF9F2] px-5">
                <div className="w-full max-w-md rounded-3xl border border-[#F0DDCD] bg-[#FFFCF8] p-8 text-center shadow-sm">
                    <Pizza className="mx-auto h-16 w-16 text-[#C62828]" />

                    <h1 className="mt-5 text-2xl font-extrabold text-[#8B1E1E]">
                        Please Sign In
                    </h1>

                    <p className="mt-3 text-sm leading-7 text-[#765B50]">
                        Sign in to your PizzaHub account to manage your profile.
                    </p>

                    <button
                        onClick={() => router.push("/signin")}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C62828] px-6 py-3 font-bold text-white transition hover:bg-[#8B1E1E]"
                    >
                        Sign In
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        );
    }
    return (
         <section className="min-h-screen bg-[#FFF9F2] px-4 py-12 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl">
        
                        {/* Page Heading */}
                        <div className="mb-10 text-center">
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE9DC] px-4 py-2 text-sm font-bold text-[#C62828]">
                                <span className="h-2 w-2 rounded-full bg-[#F07818]" />
                                ACCOUNT SETTINGS
                            </span>
        
                            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#8B1E1E] sm:text-4xl">
                                My Profile
                            </h1>
        
                            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#765B50] sm:text-base">
                                Manage your personal information and keep your
                                PizzaHub account up to date.
                            </p>
                        </div>
        
                        {/* Profile Overview */}
                        <div className="overflow-hidden rounded-3xl border border-[#F0DDCD] bg-[#FFFCF8] shadow-sm">
                            <div className="h-2 bg-linear-to-r from-[#C62828] to-[#F07818]" />
        
                            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        
                                <div className="flex min-w-0 items-center gap-5">
                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#F07818] bg-[#FCE9DC] shadow-sm sm:h-24 sm:w-24">
                                        {user.image ? (
                                            <Image
                                                width={96}
                                                height={96}
                                                src={user.image}
                                                alt="Profile picture"
                                                unoptimized
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <UserRound className="h-12 w-12 text-[#C62828]" />
                                        )}
                                    </div>
        
                                    <div className="min-w-0">
                                        <h2 className="truncate text-xl font-extrabold text-[#8B1E1E] sm:text-2xl">
                                            {user.name || "PizzaHub User"}
                                        </h2>
        
                                        <p className="mt-2 break-all text-sm text-[#80675B]">
                                            {user.email}
                                        </p>
        
                                        <div className="mt-3 flex flex-wrap items-center gap-2">
                                            <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                                <span className="h-2 w-2 rounded-full bg-green-500" />
                                                Account Active
                                            </span>
        
                                            <span className="rounded-full bg-[#FCE9DC] px-3 py-1 text-xs font-semibold capitalize text-[#C62828]">
                                                {user.role || "customer"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
        
                                <button
                                    onClick={handleSignOut}
                                    disabled={signingOut}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:border-red-500 hover:bg-red-50 disabled:opacity-60"
                                >
                                    {signingOut ? (
                                        <Loader2 size={18} className="animate-spin" />
                                    ) : (
                                        <LogOut size={18} />
                                    )}
                                    {signingOut ? "Signing Out..." : "Sign Out"}
                                </button>
                            </div>
                        </div>
        
                        {/* Personal Information */}
                        <div className="mt-8 overflow-hidden rounded-3xl border border-[#F0DDCD] bg-[#FFFCF8] shadow-sm">
        
                            <div className="border-b border-[#F0DDCD] px-6 py-6 sm:px-8">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCE9DC]">
                                        <UserRound className="text-[#C62828]" size={22} />
                                    </div>
        
                                    <div>
                                        <h2 className="text-xl font-extrabold text-[#8B1E1E] sm:text-2xl">
                                            Personal Information
                                        </h2>
        
                                        <p className="mt-1 text-sm text-[#80675B]">
                                            Update your name and profile photo.
                                        </p>
                                    </div>
                                </div>
                            </div>
        
                            <div className="p-6 sm:p-8">
                                <form onSubmit={handleUpdateUser}>
                                    <fieldset
                                        disabled={updating}
                                        className="flex flex-col gap-5"
                                    >
        
                                        {/* Full Name */}
                                        <div>
                                            <label
                                                htmlFor="name"
                                                className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3D2924]"
                                            >
                                                <UserRound size={17} className="text-[#C62828]" />
                                                Full Name
                                            </label>
        
                                            <input
                                                id="name"
                                                name="name"
                                                type="text"
                                                defaultValue={user.name || ""}
                                                placeholder="Enter your full name"
                                                required
                                                className="w-full rounded-xl border border-[#EAD7C7] bg-white px-4 py-3 text-sm text-[#3D2924] outline-none transition placeholder:text-[#A89589] focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/10"
                                            />
                                        </div>
        
                                        {/* Profile Image Upload */}
                                        <div>
                                            <label
                                                htmlFor="image"
                                                className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3D2924]"
                                            >
                                                <Camera size={17} className="text-[#C62828]" />
                                                Profile Photo
                                            </label>
        
                                            <div className="rounded-2xl border-2 border-dashed border-[#EAD7C7] bg-white p-5">
        
                                                <div className="flex flex-col items-center gap-4 sm:flex-row">
        
                                                    {/* Preview */}
                                                    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#F0DDCD] bg-[#FCE9DC]">
                                                        {previewImage || user.image ? (
                                                            <Image
                                                                src={previewImage || user.image}
                                                                alt="Profile preview"
                                                                fill
                                                                unoptimized
                                                                className="object-cover"
                                                                sizes="96px"
                                                            />
                                                        ) : (
                                                            <UserRound className="h-12 w-12 text-[#C62828]" />
                                                        )}
                                                    </div>
        
                                                    <div className="flex-1 text-center sm:text-left">
                                                        <p className="font-semibold text-[#3D2924]">
                                                            Upload a new profile photo
                                                        </p>
        
                                                        <p className="mt-1 text-xs leading-6 text-[#80675B]">
                                                            JPG, PNG or WebP. Maximum file size 5 MB.
                                                        </p>
        
                                                        <label
                                                            htmlFor="image"
                                                            className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#FCE9DC] px-4 py-2.5 text-sm font-bold text-[#C62828] transition hover:bg-[#F8D9C7]"
                                                        >
                                                            <Upload size={17} />
                                                            Choose Photo
                                                        </label>
        
                                                        <input
                                                            id="image"
                                                            name="image"
                                                            type="file"
                                                            accept="image/jpeg,image/png,image/webp"
                                                            onChange={handleImageChange}
                                                            className="hidden"
                                                        />
                                                    </div>
        
                                                    {selectedFile && (
                                                        <button
                                                            type="button"
                                                            onClick={handleRemoveImage}
                                                            className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                                                        >
                                                            <X size={17} />
                                                            Remove
                                                        </button>
                                                    )}
                                                </div>
        
                                                {selectedFile && (
                                                    <p className="mt-4 break-all rounded-lg bg-[#FFF9F2] p-3 text-xs text-[#765B50]">
                                                        Selected: {selectedFile.name}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
        
                                        {/* Email */}
                                        <div>
                                            <label
                                                htmlFor="email"
                                                className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3D2924]"
                                            >
                                                <Mail size={17} className="text-[#C62828]" />
                                                Email Address
                                            </label>
        
                                            <input
                                                id="email"
                                                type="email"
                                                value={user.email || ""}
                                                readOnly
                                                className="w-full cursor-not-allowed rounded-xl border border-[#EAD7C7] bg-[#FFF9F2] px-4 py-3 text-sm text-[#80675B] outline-none"
                                            />
        
                                            <p className="mt-2 text-xs text-[#80675B]">
                                                Your email address cannot be changed here.
                                            </p>
                                        </div>
        
                                        {/* Save Button */}
                                        <div className="mt-2 border-t border-[#F0DDCD] pt-5">
                                            <button
                                                type="submit"
                                                disabled={updating}
                                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C62828] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#8B1E1E] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                                            >
                                                {updating ? (
                                                    <>
                                                        <Loader2 size={19} className="animate-spin" />
                                                        Uploading & Saving...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Save size={19} />
                                                        Save Changes
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </fieldset>
                                </form>
                            </div>
                        </div>
        
                        {/* Security Information */}
                        <div className="mt-6 rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-5">
                            <div className="flex items-start gap-3">
                                <ShieldCheck className="mt-1 shrink-0 text-[#F07818]" size={22} />
        
                                <div>
                                    <h3 className="font-bold text-[#8B1E1E]">
                                        Your Account, Your Security
                                    </h3>
        
                                    <p className="mt-1 text-sm leading-7 text-[#765B50]">
                                        Your PizzaHub account information is managed securely.
                                        Keep your profile details updated for a better experience.
                                    </p>
                                </div>
                            </div>
                        </div>
        
                        <div className="mt-8 text-center">
                            <p className="text-xs leading-6 text-[#80675B]">
                                Fresh Taste, Happy Moments — Enjoy your PizzaHub experience!
                            </p>
                        </div>
                    </div>
                </section>
            );
};

export default ProfileSettings;