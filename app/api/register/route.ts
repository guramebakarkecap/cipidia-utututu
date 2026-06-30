import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcryptjs";

const ALLOWED_ROLES = ["BUYER", "SELLER", "DRIVER"] as const;
type RoleInput = (typeof ALLOWED_ROLES)[number];

function isValidRole(value: string): value is RoleInput {
    return ALLOWED_ROLES.includes(value as RoleInput);
}

export async function POST/*create*/(request: Request) {
    try {
        const body = await request.json();
        const { username, email, password, roles, } = body as {
            username?: string;
            email?: string;
            password?: string;
            roles?: string[];
        };

        if (!username || username.trim().length < 3) {
            return NextResponse.json({ error: "Username must be at least 3 characters long." },
                { status: 400 });
        }

        if (!email || !email.includes("@")) {
            return NextResponse.json(
                { error: "Invalid email address." },
                { status: 400 }
            );
        }

        if (!password || password.length < 8) {
            return NextResponse.json(
                { error: "Password must be at least 8 characters long." },
                { status: 400 }
            );
        }

        if (!roles || roles.length === 0) {
            return NextResponse.json(
                { error: "Please select at least one role." },
                { status: 400 }
            );
        }

        const validRoles = roles.filter(isValidRole);
        if (validRoles.length !== roles.length) {
            return NextResponse.json(
                { error: "One or more selected roles are invalid." },
                { status: 400 }
            );
        }

        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [{ username }, { email }],
            },
        });

        if (existingUser) {
            return NextResponse.json(
                { error: "Username or email is already taken." },
                { status: 409 }
            );
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                username,
                email,
                passwordHash,
                roles: {
                    create: validRoles.map((role) => ({ role })),
                },
            },

            select: {
                id: true,
                username: true,
                email: true,
                createdAt: true,
                roles: { select: { role: true } },
            },
        });

        return NextResponse.json({ user }, { status: 201 });
    } catch (err) {
        console.error("Error during user registration:", err);
        return NextResponse.json(
            { error: "An unexpected error occurred during registration." },
            { status: 500 }
        );
    }
}