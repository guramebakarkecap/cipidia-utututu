'use client';
import Button from '../components/Button';
import Input from '../components/Input';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ReviewForm() {
    const router = useRouter();

    const [reviewerName, setReviewerName] = useState('');
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ reviewerName, rating, comment }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error ?? 'Could not submit review.');
                return;
            }

            setReviewerName('');
            setRating(5);
            setComment('');
            setSuccess(true);

            router.refresh();
        } catch {
            setError('Could not reach the server. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="border rounded p-4 flex flex-col gap-3 mb-8">
            <h3 className="font-bold text-lg">Leave a Review</h3>

            <Input
                type="text"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                className="border rounded px-3 py-2 w-full"
                required
            />

            <div>
                <label className="block mb-1 text-sm font-medium">Rating</label>
                <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="border rounded px-3 py-2 w-full"
                >
                    {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                            {n} {n === 1 ? 'star' : 'stars'}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block mb-1 text-sm font-medium">Comment</label>
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="border rounded px-3 py-2 w-full"
                    rows={3}
                    required
                />
            </div>

            {error && <p className="text-red-600 text-sm">{error}</p>}
            {success && (
                <p className="text-green-600 text-sm">Thanks for your review!</p>
            )}

            <Button
                type="submit"
                disabled={isSubmitting}
                className="self-start"
            >
                {isSubmitting ? 'Submitting...' : 'Submit Review'}
            </Button>
        </form>
    );
}