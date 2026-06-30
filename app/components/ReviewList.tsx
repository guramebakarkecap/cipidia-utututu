import { prisma } from '../lib/prisma';

export default async function ReviewList() {
    const reviews = await prisma.review.findMany({
        orderBy: { createdAt: 'desc' },
        take: 20,
    });

    if (reviews.length === 0) {
        return <p className="text-gray-500">No reviews yet. Be the first!</p>;
    }

    return (
        <div className="flex flex-col gap-4">
            {reviews.map((review) => (
                <div key={review.id} className="border rounded p-4">
                    <div className="flex justify-between items-center mb-1">
                        <span className="font-bold">{review.reviewerName}</span>
                        <span className="text-yellow-500">{'★'.repeat(review.rating)}</span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                </div>
            ))}
        </div>
    );
}