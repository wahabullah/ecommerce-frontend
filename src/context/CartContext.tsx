import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

/* =========================
   Types
========================= */

export interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  increaseQty: (id: string) => void;
  decreaseQty: (id: string) => void;
  clearCart: () => void; // ✅ NEW
}

/* =========================
   Context
========================= */

const CartContext = createContext<CartContextType | undefined>(undefined);

/* =========================
   Provider
========================= */

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  /* Save cart to localStorage */
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  /* Add to Cart */
  const addToCart = (product: Product) => {
    const existingItem = cart.find((item) => item._id === product._id);

    if (existingItem) {
      increaseQty(product._id);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  /* Remove Item */
  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item._id !== id));
  };

  /* Increase Quantity */
  const increaseQty = (id: string) => {
    setCart(
      cart.map((item) =>
        item._id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  /* Decrease Quantity */
  const decreaseQty = (id: string) => {
    setCart(
      cart.map((item) =>
        item._id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  /* 🔥 Clear Cart (USED AFTER ORDER) */
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

/* =========================
   Hook
========================= */

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
};