import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  return (
    <nav className="flex justify-between bg-gray-900 px-6 py-3.5 font-bold text-white">
      <Link to="/">Product Explorer</Link>
      <Link to="/cart">Cart ({totalItems})</Link>
    </nav>
  );
}