import { NextRequest, NextResponse } from "next/server";
import { verifySession } from "./app/lib/auth";

// Maps a URL prefix to the role required to access it
const PROTECTED_PREFIXES: { prefix: string; role: string }[] = [
    { prefix: "/dashboard/admin", role: "ADMIN" },
    { prefix: "/dashboard/seller", role: "SELLER" },
    { prefix: "/dashboard/buyer", role: "BUYER" },
    { prefix: "/dashboard/driver", role: "DRIVER" },
];

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const matchedRule = PROTECTED_PREFIXES.find((rule) =>
        pathname.startsWith(rule.prefix)
    );

    // This URL isn't one we protect -> let it through untouched
    if (!matchedRule) {
        return NextResponse.next();
    }

    const token = request.cookies.get("session")?.value;

    if (!token) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    const session = await verifySession(token);

    if (!session) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // Logged in, but either no active role chosen yet, or wrong role for this page
    if (session.activeRole !== matchedRule.role) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // All checks passed -> let the request through to the actual page
    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*"],
};