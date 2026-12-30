import { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";
import ProductCard from "../components/ProductCard";
import { Loading, ErrorMessage } from "../components/Status";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  // Wait 500ms after the user stops typing before searching
  const debouncedSearch = useDebounce(search, 500);

  // Fetch products once when the page loads
  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        const response = await fetch("https://dummyjson.com/products?limit=30");
        if (!response.ok) {
          throw new Error("Could not load products");
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // Build unique list of categories from the fetched products
  const categories = ["all"];
  for (let i = 0; i < products.length; i++) {
    const cat = products[i].category;
    if (!categories.includes(cat)) {
      categories.push(cat);
    }
  }

  // Filter products by selected category and debounced search text
  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(debouncedSearch.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      {/* Search box and category dropdown */}
      <div className="mb-5 flex gap-2.5">
        <input
          className="flex-1 rounded border border-gray-300 bg-white p-2.5"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="rounded border border-gray-300 bg-white p-2.5 capitalize"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Product cards grid */}
      {filteredProducts.length === 0 ? (
        <p className="py-10 text-center">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
