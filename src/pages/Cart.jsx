import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <p className="py-10 text-center">
        Your cart is empty.{" "}
        <Link to="/" className="text-blue-600 hover:underline">Browse products</Link>
      </p>
    );
  }

  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold">Your Cart</h2>
      {cart.map((item) => (
        <div
          key={item.id}
          className="mb-2.5 flex items-center gap-4 rounded-lg bg-white p-2.5 shadow"
        >
          <img
            className="h-16 w-16 object-contain"
            src={item.thumbnail}
            alt={item.title}
            referrerPolicy="no-referrer"
          />
                    <div className="flex-1">
            <h4 className="font-semibold">{item.title}</h4>
            <p>${item.price}</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              className="rounded bg-gray-900 px-3 py-1 text-white"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
            >
              −
            </button>
            <span>{item.quantity}</span>
            <button
              className="rounded bg-gray-900 px-3 py-1 text-white"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              +
            </button>
          </div>
          <p className="w-20 text-right">${(item.price * item.quantity).toFixed(2)}</p>
          <button
            className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}
      <h3 className="mt-4 text-xl font-bold">Total: ${totalPrice.toFixed(2)}</h3>
      <button
        className="mt-2 rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        onClick={clearCart}
      >
        Clear Cart
      </button>
    </div>
  );
}