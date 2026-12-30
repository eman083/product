import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Loading, ErrorMessage } from "../components/Status";

export default function ProductDetail() {
  // Get the product id from the URL (/product/:id)
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch one product whenever the URL id changes
  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) {
          throw new Error("Product not found");
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <Link to="/" className="text-blue-600 hover:underline">
        ← Back
      </Link>

      <div className="mt-4 flex flex-wrap gap-6 rounded-lg bg-white p-5 shadow">
        <img
          className="w-80 max-w-full object-contain"
          src={product.thumbnail}
          alt={product.title}
          referrerPolicy="no-referrer"
        />

        <div className="flex-1 space-y-2">
          <h2 className="text-2xl font-bold">{product.title}</h2>
          <p className="text-sm capitalize text-gray-500">
            {product.category} | {product.brand}
          </p>
          <p>{product.description}</p>
          <p className="text-xl font-bold text-green-700">${product.price}</p>
          <p>Rating: {product.rating} / 5</p>
          <p>Stock: {product.stock}</p>
          <button
            className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
