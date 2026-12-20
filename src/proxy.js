
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function proxy(request) {
    // Get current session
    const session = await auth.api.getSession({
        headers: request.headers,
    });

    const user = session?.user;

    const pathname = request.nextUrl.pathname;

    // 1. User login না থাকলে Sign In page-এ পাঠাবে
    if (!user) {
        return NextResponse.redirect(
            new URL("/signin", request.url)
        );
    }

    // 2. Get user's role
    const role = user.role?.toLowerCase();

    // 3. Admin Dashboard Protection
    if (pathname.startsWith("/dashboard/admin")) {
        if (role !== "admin") {
            if (role === "vendor") {
                return NextResponse.redirect(
                    new URL("/dashboard/vendor", request.url)
                );
            }

            if (role === "customer") {
                return NextResponse.redirect(
                    new URL("/dashboard/customer", request.url)
                );
            }

            return NextResponse.redirect(
                new URL("/", request.url)
            );
        }
    }

    // 4. Vendor Dashboard Protection
    if (pathname.startsWith("/dashboard/vendor")) {
        if (role !== "vendor") {
            if (role === "admin") {
                return NextResponse.redirect(
                    new URL("/dashboard/admin", request.url)
                );
            }

            if (role === "customer") {
                return NextResponse.redirect(
                    new URL("/dashboard/customer", request.url)
                );
            }

            return NextResponse.redirect(
                new URL("/", request.url)
            );
        }
    }

    // 5. Customer Dashboard Protection
    if (pathname.startsWith("/dashboard/customer")) {
        if (role !== "customer") {
            if (role === "admin") {
                return NextResponse.redirect(
                    new URL("/dashboard/admin", request.url)
                );
            }

            if (role === "vendor") {
                return NextResponse.redirect(
                    new URL("/dashboard/vendor", request.url)
                );
            }

            return NextResponse.redirect(
                new URL("/", request.url)
            );
        }
    }

    // 6. Allow authorized user
    return NextResponse.next();
}

export const config = {
    matcher: [
        "/menu/:path*",
        "/profile",
        "/dashboard/:path*",
    ],
};
