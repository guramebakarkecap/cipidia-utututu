import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set in your .env file");
}

const secretKey = new TextEncoder().encode(JWT_SECRET);

export type SessionPayLoad = {
    userId: string;
    username: string;
    roles: string[];
    activeRole: string | null;
};

export async function signSession(payload: SessionPayLoad): Promise<string> {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("2h")
        .sign(secretKey);
}

export async function verifySession(
    token: string
): Promise<SessionPayLoad | null> {
    try {
        const { payload } = await jwtVerify(token, secretKey);
        return payload as SessionPayLoad;
    } catch {
        return null;
    }
}