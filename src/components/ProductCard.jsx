import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="rounded-lg bg-white p-3 text-center shadow">
      <Link to={`/product/${product.id}`}>
              <img
          className="h-40 w-full object-contain"
          src={product.thumbnail}
          alt={product.title}
          referrerPolicy="no-referrer"
        />
        <h3 className="mt-2 font-semibold">{product.title}</h3>
      </Link>
      <p className="text-sm capitalize text-gray-500">{product.category}</p>
      <p className="font-bold text-green-700">${product.price}</p>
      <button
        className="mt-2 rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}