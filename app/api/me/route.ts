import { NextRequest, NextResponse } from "next/server";
import { verifySession } from "../../lib/auth";

export async function GET(request: NextRequest) {
    const token = request.cookies.get("session")?.value;

    if (!token) {
        return NextResponse.json({ user: null }, { status: 200 });
    }

    const session = await verifySession(token);

    if (!session) {
        return NextResponse.json({ user: null }, { status: 200 });
    }

    return NextResponse.json({
        user: {
            userId: session.userId,
            username: session.username,
            roles: session.roles,
            activeRole: session.activeRole,
        },
    });
}