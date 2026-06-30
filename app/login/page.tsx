'use client';
import Button from '../components/Button';
import Input from '../components/Input';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // null = still on the login form. An array = login succeeded, now picking a role.
    const [ownedRoles, setOwnedRoles] = useState<string[] | null>(null);

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error ?? 'Login failed.');
                return;
            }

            if (data.requiresRoleSelection) {
                // Multiple roles owned -> switch this component into "pick a role" mode
                setOwnedRoles(data.roles);
            } else {
                // Single role -> already activated by the backend, just go in
                router.push('/');
            }
        } catch {
            setError('Could not reach the server. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleSelectRole(role: string) {
        setError(null);
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/select-role', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error ?? 'Could not select that role.');
                return;
            }

            router.push('/');
        } catch {
            setError('Could not reach the server. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    // --- Mode 2: role picker ---
    if (ownedRoles) {
        return (
            <main className="p-8 max-w-md mx-auto">
                <h1 className="text-3xl font-bold mb-6">Choose your role</h1>
                <p className="text-gray-500 mb-6">
                    Your account has more than one role. Pick which one to use for this session.
                </p>

                <div className="flex flex-col gap-3">
                    {ownedRoles.map((role) => (
                        <Button
                            key={role}
                            variant="secondary"
                            onClick={() => handleSelectRole(role)}
                            disabled={isSubmitting}
                            className="text-left"
                        >
                            {role}
                        </Button>
                    ))}
                </div>

                {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
            </main>
        );
    }

    // --- Mode 1: login form ---
    return (
        <main className="p-8 max-w-md mx-auto">
            <h1 className="text-3xl font-bold mb-6">Login to SEAPEDIA</h1>

            <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <Input
                    id="username"
                    label="Username or Email"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border rounded px-3 py-2 w-full"
                    required
                />

                {error && <p className="text-red-600 text-sm">{error}</p>}

                <Button
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Logging in...' : 'Login'}
                </Button>
            </form>
        </main>
    );
}