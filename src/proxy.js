
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function proxy(request) {
    const session = await auth.api.getSession({
        headers: request.headers,
    });

    const user = session?.user;

    // User login না থাকলে Sign In page-এ পাঠাবে
    if (!user) {
        return NextResponse.redirect(
            new URL("/signin", request.url)
        );
    }

    // Login থাকলে requested page-এ যেতে দেবে
    return NextResponse.next();
}

export const config = {
    matcher: [
        "/menu/:path",
        "/profile",
        "/dashboard/:path*"
    ],
};
