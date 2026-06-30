import Link from "next/link";
import { Product } from "../lib/dummyProducts";

type Props = {
    product: Product;
};

export default function ProductCard({ product }: Props) {
    return (
        <Link
            href={`/products/${product.id}`}
            className="border p-4 rounded mb-4 block hover:bg-gray-50"
        >
            <p className="text-lg font-bold">{product.name}</p>
            <p className="text-gray-500">Rp{product.price}</p>
            <p className="text-gray-500">Stock: {product.stock}</p>
        </Link>
    );
}