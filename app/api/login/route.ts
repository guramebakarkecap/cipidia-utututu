import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "../../lib/prisma"
import { signSession } from "../../lib/auth"

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { username, password } = body as {
            username?: string;
            password?: string;
        };

        if (!username || !password) {
            return NextResponse.json(
                { error: "Username and password are required." },
                { status: 400 }
            );
        }

        const user = await prisma.user.findFirst({
            where: { OR: [{ username }, { email: username }] },
            include: { roles: true },
        });

        if (!user) {
            return NextResponse.json(
                { error: "Invalid username or password." },
                { status: 401 }
            );
        }

        const passwordMatches = await bcrypt.compare(password, user.passwordHash);
        if (!passwordMatches) {
            return NextResponse.json(
                { error: "Invalid username or password." },
                { status: 401 }
            );
        }

        const roleNames = user.roles.map((r) => r.role);
        const hasSingleRole = roleNames.length === 1;

        const token = await signSession({
            userId: user.id,
            username: user.username,
            roles: roleNames,
            activeRole: hasSingleRole ? roleNames[0] : null,
        });

        const response = NextResponse.json({
            user: { id: user.id, username: user.username, email: user.email },
            roles: roleNames,
            activeRole: hasSingleRole ? roleNames[0] : null,
            requiresRoleSelection: !hasSingleRole,
        });

        response.cookies.set("session", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: 'lax',
            path: "/",
            maxAge: 60 * 60 * 2, //60x60x2 detik (karena satuannya detik) = 2 jam
        });

        return response;
    } catch (err) {
        console.error("Login error:", err);
        return NextResponse.json(
            { error: "Something went wrong while logging in." },
            { status: 500 }
        );
    }
}