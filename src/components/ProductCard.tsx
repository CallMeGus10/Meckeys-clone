import type { Product } from "../types/Product";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group">

      <div className="relative h-60 overflow-hidden rounded border border-gray-300">

        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </Link>

        <button
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded bg-[#333] text-xl text-white transition hover:bg-black"
          aria-label="Add to wishlist"
        >
          ♥
        </button>

      </div>

      <div className="px-1 pt-4 text-center">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold leading-tight">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 text-xl text-orange-400">
          {"★".repeat(product.rating)}
        </div>

        <div className="mt-1 text-sm">

          {product.originalPrice && (
            <span className="mr-1 text-gray-400 line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}

          <span className="font-medium text-gray-700">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;