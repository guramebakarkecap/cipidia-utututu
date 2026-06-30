'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type Me = {
    userId: string;
    username: string;
    roles: string[];
    activeRole: string | null;
};

const DASHBOARD_PATHS: Record<string, string> = {
    ADMIN: '/dashboard/admin',
    SELLER: '/dashboard/seller',
    BUYER: '/dashboard/buyer',
    DRIVER: '/dashboard/driver',
};

export default function ProfilePage() {
    const router = useRouter();
    const [me, setMe] = useState<Me | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('/api/me')
            .then((res) => res.json())
            .then((data) => {
                if (!data.user) {
                    // Not logged in at all -> bounce to login
                    router.push('/login');
                    return;
                }
                setMe(data.user);
            })
            .finally(() => setIsLoading(false));
    }, [router]);

    if (isLoading) {
        return <main className="p-8">Loading...</main>;
    }

    if (!me) {
        return null; // we're already redirecting via router.push above
    }

    return (
        <main className="p-8 max-w-lg">
            <h1 className="text-3xl font-bold mb-6">My Profile</h1>

            <div className="border rounded p-4 mb-6">
                <p className="mb-2">
                    <span className="font-medium">Username:</span> {me.username}
                </p>
                <p className="mb-2">
                    <span className="font-medium">Roles owned:</span>{' '}
                    {me.roles.join(', ')}
                </p>
                <p>
                    <span className="font-medium">Active role:</span>{' '}
                    {me.activeRole ?? 'None selected'}
                </p>
            </div>

            <h2 className="font-bold mb-2">Go to your dashboard</h2>
            <div className="flex flex-col gap-2">
                {me.roles.map((role) => (
                    <Link
                        key={role}
                        href={DASHBOARD_PATHS[role]}
                        className="border rounded px-4 py-2 hover:bg-gray-50"
                    >
                        {role} Dashboard
                    </Link>
                ))}
            </div>
        </main>
    );
}