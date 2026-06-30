'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '../components/Button';
import Input from '../components/Input';

const AVAILABLE_ROLES = ['BUYER', 'SELLER', 'DRIVER'] as const;

export default function RegisterPage() {
    const router = useRouter();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    function toggleRole(role: string) {
        setSelectedRoles((current) =>
            current.includes(role)
                ? current.filter((r) => r !== role)
                : [...current, role]
        );
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password, roles: selectedRoles }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error ?? 'Something went wrong.');
                return;
            }

            router.push('/login');
        } catch {
            setError('Could not reach the server. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className="p-8 max-w-md mx-auto">
            <h1 className="text-3xl font-bold mb-6">Register for SEAPEDIA</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input
                    id="username"
                    label="Username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <Input
                    id="email"
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <Input
                    id="password"
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <div>
                    <label className="block mb-2 font-medium">I want to be a...</label>
                    <div className="flex gap-4">
                        {AVAILABLE_ROLES.map((role) => (
                            <label key={role} className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={selectedRoles.includes(role)}
                                    onChange={() => toggleRole(role)}
                                />
                                {role}
                            </label>
                        ))}
                    </div>
                </div>

                {error && <p className="text-red-600 text-sm">{error}</p>}

                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Registering...' : 'Register'}
                </Button>
            </form>
        </main>
    );
}