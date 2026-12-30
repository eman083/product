import { createContext, useContext, useReducer, useEffect } from "react";

// 1. Create a Context so any component can access the cart
const CartContext = createContext();

// 2. Load saved cart from localStorage when the app starts
function getSavedCart() {
  const saved = localStorage.getItem("cart");
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

// 3. Reducer function: decides how the cart changes for each action
function cartReducer(state, action) {
  if (action.type === "ADD") {
    const item = action.product;
    const found = state.find((cartItem) => cartItem.id === item.id);

    // If product is already in cart, increase its quantity by 1
    if (found) {
      return state.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    }

    // Otherwise add the new product with quantity 1
    return [...state, { ...item, quantity: 1 }];
  }

  if (action.type === "REMOVE") {
    // Keep every item except the one with the matching id
    return state.filter((cartItem) => cartItem.id !== action.id);
  }

  if (action.type === "UPDATE_QTY") {
    // If quantity goes below 1, remove the item from cart
    if (action.quantity < 1) {
      return state.filter((cartItem) => cartItem.id !== action.id);
    }
    return state.map((cartItem) =>
      cartItem.id === action.id
        ? { ...cartItem, quantity: action.quantity }
        : cartItem
    );
  }

  if (action.type === "CLEAR") {
    return [];
  }

  return state;
}

// 4. Provider component that wraps the whole app in main.jsx
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], getSavedCart);

  // Save cart to localStorage every time the cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Helper functions that components call
  function addToCart(product) {
    dispatch({
      type: "ADD",
      product: {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
      },
    });
  }

  function removeFromCart(id) {
    dispatch({ type: "REMOVE", id: id });
  }

  function updateQuantity(id, quantity) {
    dispatch({ type: "UPDATE_QTY", id: id, quantity: quantity });
  }

  function clearCart() {
    dispatch({ type: "CLEAR" });
  }

  // Calculate total items (for Navbar) and total price (for Cart page)
  let totalItems = 0;
  let totalPrice = 0;
  for (let i = 0; i < cart.length; i++) {
    totalItems = totalItems + cart[i].quantity;
    totalPrice = totalPrice + cart[i].price * cart[i].quantity;
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// 5. Simple custom hook so components can easily read the cart
export function useCart() {
  return useContext(CartContext);
}
