import ProductCard from "../components/ProductCard";
import { dummyProducts } from "../lib/dummyProducts";

export default function ProductsPage() {
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold mb-2">All Products</h1>
            <p className="text-gray-500 mb-8">
                Browse products from sellers across SEAPEDIA.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {dummyProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </main>
    );
}