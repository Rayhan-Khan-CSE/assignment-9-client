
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
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];
        if (!allowedTypes.includes(file.type)) {
            toast.error("Only JPG, PNG and WEBP images are allowed!");
            e.target.value = "";
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5 MB!");
            e.target.value = "";
            return;
        }
        setSelectedFile(file);
        const previewUrl = URL.createObjectURL(file);
        setPreviewImage(previewUrl);
    };
    const handleRemoveImage = () => {
        setSelectedFile(null);
        setPreviewImage("");
        const fileInput = document.getElementById("image");
        if (fileInput) {
            fileInput.value = "";
        }
    };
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
                if (!uploadResult?.success || !uploadResult?.url) {
                    throw new Error(
                        uploadResult?.message || "Image upload failed!"
                    );
                }
                imageUrl = uploadResult.url;
            }
            const updateResult = await apiFetch("/profile/update", {
                method: "PATCH",
                body: JSON.stringify({
                    name,
                    image: imageUrl,
                }),
            });
            if (!updateResult?.success) {
                throw new Error(
                    updateResult?.message || "Failed to update profile!"
                );
            }
            toast.success("Profile updated successfully!");
            setSelectedFile(null);
            setPreviewImage("");
            await authClient.getSession();
            router.refresh();
        } catch (error) {
            console.error("Profile update error:", error);
            toast.error(
                error.message || "Failed to update profile!"
            );
        } finally {
            setUpdating(false);
        }
    };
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
    if (isPending) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#FFF9F2]">
                <Loader2 className="h-10 w-10 animate-spin text-[#C62828]" />
            </div>
        );
    }
    if (!user) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#FFF9F2] px-4 py-8 sm:px-5">
                <div className="w-full max-w-md rounded-3xl border border-[#F0DDCD] bg-[#FFFCF8] p-5 text-center shadow-sm sm:p-8">
                    <Pizza className="mx-auto h-14 w-14 text-[#C62828] sm:h-16 sm:w-16" />
                    <h1 className="mt-5 text-xl font-extrabold text-[#8B1E1E] sm:text-2xl">
                        Please Sign In
                    </h1>
                    <p className="mt-3 text-sm leading-7 text-[#765B50]">
                        Sign in to your PizzaHub account to manage your profile.
                    </p>
                    <button
                        onClick={() => router.push("/signin")}
                        className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#C62828] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#8B1E1E] sm:px-6 sm:text-base"
                    >
                        Sign In
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        );
    }
    return (
        <section className="min-h-screen min-w-0 bg-white px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
            <div className="mx-auto w-full max-w-4xl min-w-0">
                <div className="mb-8 text-center sm:mb-10">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE9DC] px-3 py-2 text-xs font-bold text-[#C62828] sm:px-4 sm:text-sm">
                        <span className="h-2 w-2 rounded-full bg-[#F07818]" />
                        ACCOUNT SETTINGS
                    </span>
                    <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#8B1E1E] sm:mt-5 sm:text-4xl">
                        My Profile
                    </h1>
                    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#765B50] sm:text-base">
                        Manage your personal information and keep your
                        PizzaHub account up to date.
                    </p>
                </div>
                <div className="min-w-0 overflow-hidden rounded-3xl border border-[#F0DDCD] bg-[#FFFCF8] shadow-sm">
                    <div className="h-2 bg-linear-to-r from-[#C62828] to-[#F07818]" />
                    <div className="flex min-w-0 flex-col gap-5 p-4 sm:gap-6 sm:p-8 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#F07818] bg-[#FCE9DC] shadow-sm sm:h-24 sm:w-24">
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
                                    <UserRound className="h-10 w-10 text-[#C62828] sm:h-12 sm:w-12" />
                                )}
                            </div>
                            <div className="min-w-0">
                                <h2 className="wrap-break-words text-lg font-extrabold text-[#8B1E1E] sm:text-2xl">
                                    {user.name || "PizzaHub User"}
                                </h2>
                                <p className="mt-1 break-all text-xs text-[#80675B] sm:mt-2 sm:text-sm">
                                    {user.email}
                                </p>
                                <div className="mt-2 flex flex-wrap items-center gap-2 sm:mt-3">
                                    <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-700 sm:px-3 sm:text-xs">
                                        <span className="h-2 w-2 rounded-full bg-green-500" />
                                        Account Active
                                    </span>
                                    <span className="rounded-full bg-[#FCE9DC] px-2.5 py-1 text-[11px] font-semibold capitalize text-[#C62828] sm:px-3 sm:text-xs">
                                        {user.role || "customer"}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={handleSignOut}
                            disabled={signingOut}
                            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:border-red-500 hover:bg-red-50 disabled:opacity-60 sm:w-auto sm:px-5"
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
                <div className="mt-6 min-w-0 overflow-hidden rounded-3xl border border-[#F0DDCD] bg-[#FFFCF8] shadow-sm sm:mt-8">
                    <div className="border-b border-[#F0DDCD] px-4 py-5 sm:px-8 sm:py-6">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCE9DC] sm:h-11 sm:w-11">
                                <UserRound className="text-[#C62828]" size={22} />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-lg font-extrabold text-[#8B1E1E] sm:text-2xl">
                                    Personal Information
                                </h2>
                                <p className="mt-1 text-xs text-[#80675B] sm:text-sm">
                                    Update your name and profile photo.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 sm:p-8">
                        <form onSubmit={handleUpdateUser}>
                            <fieldset
                                disabled={updating}
                                className="flex flex-col gap-5"
                            >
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
                                        maxLength={100}
                                        className="w-full min-w-0 rounded-xl border border-[#EAD7C7] bg-white px-4 py-3 text-sm text-[#3D2924] outline-none transition placeholder:text-[#A89589] focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/10 sm:text-base"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="image"
                                        className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3D2924]"
                                    >
                                        <Camera size={17} className="text-[#C62828]" />
                                        Profile Photo
                                    </label>
                                    <div className="rounded-2xl border-2 border-dashed border-[#EAD7C7] bg-white p-3 sm:p-5">
                                        <div className="flex min-w-0 flex-col items-center gap-4 sm:flex-row">
                                            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#F0DDCD] bg-[#FCE9DC] sm:h-24 sm:w-24">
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
                                            <div className="min-w-0 flex-1 text-center sm:text-left">
                                                <p className="wrap-break-words font-semibold text-[#3D2924]">
                                                    Upload a new profile photo
                                                </p>
                                                <p className="mt-1 text-xs leading-6 text-[#80675B]">
                                                    JPG, PNG or WebP. Maximum file size 5 MB.
                                                </p>
                                                <label
                                                    htmlFor="image"
                                                    className="mt-3 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FCE9DC] px-4 py-2.5 text-sm font-bold text-[#C62828] transition hover:bg-[#F8D9C7]"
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
                                                    className="flex shrink-0 items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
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
                                        className="w-full min-w-0 cursor-not-allowed rounded-xl border border-[#EAD7C7] bg-[#FFF9F2] px-4 py-3 text-sm text-[#80675B] outline-none"
                                    />
                                    <p className="mt-2 text-xs text-[#80675B]">
                                        Your email address cannot be changed here.
                                    </p>
                                </div>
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
                <div className="mt-6 rounded-2xl border border-[#F0DDCD] bg-[#FFFCF8] p-4 sm:p-5">
                    <div className="flex items-start gap-3">
                        <ShieldCheck className="mt-1 shrink-0 text-[#F07818]" size={22} />
                        <div className="min-w-0">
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
                <div className="mt-6 text-center sm:mt-8">
                    <p className="text-xs leading-6 text-[#80675B]">
                        Fresh Taste, Happy Moments — Enjoy your PizzaHub experience!
                    </p>
                </div>
            </div>
        </section>
    );
};
export default ProfileSettings;
