import { dummyProducts } from "../../lib/dummyProducts";
import { notFound } from "next/navigation";

type Props = {
    params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: Props) {
    const { id } = await params;
    const product = dummyProducts.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    return (
        <main className="p-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-2xl text-red-600 font-semibold mb-4">
                Rp{product.price}
            </p>
            <p className="text-gray-700 mb-4">{product.description}</p>
            <p className="text-gray-500">Stock available: {product.stock}</p>
        </main>
    );
}