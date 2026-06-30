import Link from "next/link";
import ReviewForm from "./components/ReviewForm";
import ReviewList from "./components/ReviewList";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-2">Welcome to SEAPEDIA</h1>
      <p className="text-gray-500 mb-8">
        A multi-seller marketplace connecting buyers, sellers, and delivery
        drivers.
      </p>

      <Link
        href="/products"
        className="bg-red-600 px-4 py-2 text-white rounded inline-block mb-12"
      >
        Browse Products
      </Link>

      <section>
        <h2 className="text-xl font-bold mb-4">What people are saying</h2>
        <ReviewForm />
        <ReviewList />
      </section>
    </main>
  );
}