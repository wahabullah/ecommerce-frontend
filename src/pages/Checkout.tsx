import { useCart } from "../context/CartContext";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


function Checkout() {
  const { cart } = useCart();
  const navigate = useNavigate();
   const { clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleOrder = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        navigate("/login");
        return;
      }

      if (cart.length === 0) {
        alert("Cart is empty");
        return;
      }

      await API.post(
        "/orders",
        {
          orderItems: cart,
          totalPrice: total,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order placed successfully!");

      // Clear cart
      
      clearCart();

      // Redirect to home
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow">

        <h1 className="text-2xl font-bold mb-6">
          Checkout
        </h1>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {/* Order Summary */}
            <div className="mb-6">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between mb-2"
                >
                  <span>
                    {item.name} (x{item.quantity})
                  </span>
                  <span>
                    ${item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="border-t pt-4 mb-6">
              <h2 className="text-xl font-bold">
                Total: ${total.toFixed(2)}
              </h2>
            </div>

            {/* 🔥 THIS IS WHERE THE BUTTON GOES */}
            <button
              onClick={handleOrder}
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded font-semibold"
            >
              {loading ? "Processing..." : "Place Order"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Checkout;