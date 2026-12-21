
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
export async function proxy(request) {
    const session = await auth.api.getSession({
        headers: request.headers,
    });
    const user = session?.user;
    const pathname = request.nextUrl.pathname;
    if (!user) {
        return NextResponse.redirect(
            new URL("/signin", request.url)
        );
    }
    const role = user.role?.toLowerCase();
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
    return NextResponse.next();
}
export const config = {
    matcher: [
        "/menu/:path*",
        "/profile",
        "/dashboard/:path*",
    ],
};
