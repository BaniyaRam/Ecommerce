import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { addToCart, cartItems, clearCart, removeFromCart } =
    useContext(CartContext);
  if (cartItems.length === 0) {
    return (
      <div className="mt-6 font-semibold text-center text-red-500">
        Please add something to Cart
        <Link
          to="/"
          className="block mt-2 text-blue-600 underline hover:text-blue-800"
        >
          Go To Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl p-4 mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Your Cart</h1>
      </div>

      {cartItems.map((products) => (
        <div
          key={products.id}
          className="flex items-center gap-4 p-4 mb-4 bg-white rounded-lg shadow"
        >
          <img
            src={products.thumbnail}
            alt={products.title}
            className="object-cover w-24 h-24 rounded-md"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              {products.title}
            </h3>
            <p className="text-green-800">${products.price}</p>
            <p className="bg-blue-200">Quantity:{products.quantity}</p>
          </div>
          <div>
            <button
              onClick={() => removeFromCart(products.id)}
              className="px-4 py-2 text-sm font-semibold text-white transition bg-red-500 rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
