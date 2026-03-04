import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "./lib/auth";

export async function proxy(request: NextRequest) {
    const token = request.cookies.get("token")?.value;
    const isLoginPage = request.nextUrl.pathname.startsWith("/login");
    const isApiRoute = request.nextUrl.pathname.startsWith("/api");

    // Temporarily allow seed route for first time use
    if (request.nextUrl.pathname === "/api/seed") {
        return NextResponse.next();
    }

    if (!token) {
        if (!isLoginPage) {
            return NextResponse.redirect(new URL("/login", request.url));
        }
        return NextResponse.next();
    }

    try {
        const payload = await verifyToken<{ sub: string; role: string; username: string }>(token);

        if (isLoginPage) {
            return NextResponse.redirect(new URL("/", request.url));
        }

        const response = NextResponse.next();
        response.headers.set("x-user-id", payload.sub);
        response.headers.set("x-user-role", payload.role);
        response.headers.set("x-user-username", payload.username);
        return response;
    } catch (error) {
        // Invalid or expired token
        const response = NextResponse.redirect(new URL("/login", request.url));
        response.cookies.delete("token");
        return response;
    }
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!_next/static|_next/image|favicon.ico).*)",
    ],
};
