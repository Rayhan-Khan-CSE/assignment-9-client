
import Link from "next/link";
import { Pizza, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex min-h-[80vh] flex-col items-center justify-center bg-[#FFF9F2] px-4 text-center">

            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FCE9DC]">
                <Pizza className="h-11 w-11 text-[#C62828]" />
            </div>

            <h1 className="text-6xl font-extrabold text-[#C62828]">
                404
            </h1>

            <h2 className="mt-4 text-2xl font-bold text-[#8B1E1E]">
                Page Not Found!
            </h2>

            <p className="mt-2 max-w-md text-[#765B50]">
                Sorry! The page you are looking for does not exist
                or may have been moved.
            </p>

            <Link
                href="/"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#C62828] px-6 py-3 font-semibold text-white hover:bg-[#8B1E1E]"
            >
                <Home size={18} />
                Back to Home
            </Link>

        </div>
    );
}
