import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
  } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-20 text-center">
        <button
          onClick={() => (navigate(-1))}
          className="mb-20 flex items-center gap-2 text-lg font-medium text-gray-700 hover:text-black"
        >
          ← Back
        </button>
        <h1 className="text-3xl font-bold">
          Your Cart is Empty
        </h1>

        <p className="mt-4 text-gray-500">
          Add some products to your cart.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      <button
        onClick={() => (navigate(-1))}
        className="mb-10 flex items-center gap-2 text-lg font-medium text-gray-700 hover:text-black"
      >
        ← Back
      </button>

      <h1 className="mb-8 text-3xl font-bold">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_350px]">

        <div className="space-y-5">

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-5 border-b border-gray-200 pb-5"
            >

              <img
                src={item.image}
                alt={item.name}
                className="h-32 w-32 rounded border object-cover"
              />

              <div className="flex-1">

                <h2 className="text-lg font-semibold">
                  {item.name}
                </h2>

                <p className="mt-2 text-gray-600">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Quantity: {item.quantity}
                </p>

                <button
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                  className="mt-3 text-sm font-medium text-red-600 hover:text-red-800"
                >
                  Remove
                </button>

              </div>

              <div className="font-semibold">
                ₹
                {(
                  item.price * item.quantity
                ).toLocaleString("en-IN")}
              </div>

            </div>
          ))}

        </div>

        <div className="h-fit rounded border border-gray-200 p-6">

          <h2 className="text-xl font-bold">
            Order Summary
          </h2>

          <div className="mt-6 flex justify-between border-t pt-5 text-lg font-bold">
            <span>Total</span>

            <span>
              ₹{totalPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <button className="mt-6 w-full rounded bg-black px-6 py-4 font-semibold text-white hover:bg-gray-800">
            Proceed to Checkout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Cart;