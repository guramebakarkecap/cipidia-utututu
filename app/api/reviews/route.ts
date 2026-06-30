import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { reviewerName, rating, comment } = body as {
            reviewerName?: string;
            rating?: number;
            comment?: string;
        };

        if (!reviewerName || reviewerName.trim().length === 0) {
            return NextResponse.json(
                { error: "Reviewer name is required." },
                { status: 400 }
            );
        }

        if (
            typeof rating !== "number" ||
            !Number.isInteger(rating) ||
            rating < 1 ||
            rating > 5
        ) {
            return NextResponse.json(
                { error: "Rating must be a whole number between 1 and 5." },
                { status: 400 }
            );
        }

        if (!comment || comment.trim().length === 0) {
            return NextResponse.json(
                { error: "Comment is required." },
                { status: 400 }
            );
        }

        const review = await prisma.review.create({
            data: {
                reviewerName: reviewerName.trim(),
                rating,
                comment: comment.trim(),
            },
        });

        return NextResponse.json({ review }, { status: 201 });
    } catch (err) {
        console.error("Submit review error:", err);
        return NextResponse.json(
            { error: "Something went wrong while submitting your review." },
            { status: 500 }
        );
    }
}

export async function GET() {
    const reviews = await prisma.review.findMany({
        orderBy: { createdAt: "desc" },
        take: 20,
    });

    return NextResponse.json({ reviews });
}