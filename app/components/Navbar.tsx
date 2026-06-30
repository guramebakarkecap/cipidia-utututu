'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type Me = {
    userId: string;
    username: string;
    roles: string[];
    activeRole: string | null;
};

export default function Navbar() {
    const router = useRouter();
    const [me, setMe] = useState<Me | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('/api/me')
            .then((res) => res.json())
            .then((data) => setMe(data.user))
            .finally(() => setIsLoading(false));
    }, []);

    async function handleLogout() {
        await fetch('/api/logout', { method: 'POST' });
        setMe(null);
        router.push('/');
        router.refresh(); // tells Next.js to re-fetch any server-rendered data on this page too
    }

    return (
        <nav className="border-b px-8 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold">
                SEAPEDIA
            </Link>

            <div className="flex items-center gap-4">
                {isLoading ? null : me ? (
                    <>
                        <span className="text-sm text-gray-600">
                            {me.username}
                            {me.activeRole && (
                                <span className="ml-2 bg-gray-100 px-2 py-1 rounded text-xs font-medium">
                                    {me.activeRole}
                                </span>
                            )}
                        </span>
                        <button
                            onClick={handleLogout}
                            className="text-sm text-red-600 cursor-pointer"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link href="/login" className="text-sm">
                            Login
                        </Link>
                        <Link
                            href="/register"
                            className="text-sm bg-red-600 text-white px-3 py-1.5 rounded"
                        >
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}