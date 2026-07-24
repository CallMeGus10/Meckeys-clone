import { useNavigate, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";
import { useCart } from "../context/CartContext";

function ProductDetails() {
    const { id } = useParams();

    const { addToCart } = useCart();

    const navigate = useNavigate();

    const {
      data: product,
      isLoading,
      isError,
    } = useProduct(id);

    if (isLoading) {
      return <div className="p-10">Loading product...</div>;
    }

    if (isError || !product) {
      return <div className="p-10">Product not found</div>;
    }

    return (
         <div className="mx-auto max-w-7xl px-6 py-10">

          <button
            onClick={() => navigate(-1)}
            className="mb-10 flex items-center gap-2 text-lg font-medium text-gray-700 hover:text-black"
          >
            ← Back
          </button>
      
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">

        <div className="h-[500px] overflow-hidden rounded border border-gray-300">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <p className="mb-2 text-sm text-gray-500">
            {product.brand}
          </p>

          <h1 className="text-3xl font-bold">
            {product.name}
          </h1>

          <div className="mt-4 text-xl text-orange-400">
            {"★".repeat(product.rating)}
          </div>

          <div className="mt-5 text-2xl">
            {product.originalPrice && (
              <span className="mr-3 text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}

            <span className="font-semibold">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="mt-8 space-y-3 border-t border-gray-200 pt-6">
            <p>
              <strong>Size:</strong> {product.size}
            </p>

            <p>
              <strong>Switch Type:</strong>{" "}
              {product.switchType}
            </p>

            <p>
              <strong>Connectivity:</strong>{" "}
              {product.connectivity}
            </p>

            <p>
              <strong>RGB:</strong>{" "}
              {product.rgb ? "Yes" : "No"}
            </p>

            <p>
              <strong>Hot Swap:</strong>{" "}
              {product.hotSwap ? "Yes" : "No"}
            </p>

            <p>
              <strong>Stock:</strong>{" "}
              {product.stock ? "In Stock" : "Out of Stock"}
            </p>
          </div>

          <button
          onClick={() => addToCart(product)}
            disabled={!product.stock}
            className="mt-8 w-full rounded bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {product.stock
              ? "Add to Cart"
              : "Out of Stock"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;