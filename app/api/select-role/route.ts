import { NextRequest, NextResponse } from "next/server";
import { signSession, verifySession } from "../../lib/auth";

export async function POST(request: NextRequest) {
    try {
        const token = request.cookies.get("session")?.value;
        if (!token) {
            return NextResponse.json({ error: "Not logged in." }, { status: 401 });
        }

        const session = await verifySession(token);
        if (!session) {
            return NextResponse.json(
                { error: "Session expired or invalid. Please log in again." },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { role } = body as { role?: string };

        if (!role || !session.roles.includes(role)) {
            return NextResponse.json(
                { error: "You do not own this role." },
                { status: 403 }
            );
        }

        const newToken = await signSession({
            ...session,
            activeRole: role,
        });

        const response = NextResponse.json({ activeRole: role });
        response.cookies.set("session", newToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 2,
        });

        return response;
    } catch (err) {
        console.error("Select role error:", err);
        return NextResponse.json(
            { error: "Something went wrong." },
            { status: 500 }
        );
    }
}