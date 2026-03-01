import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  // Calculate total price
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white p-10 rounded-lg shadow text-center">
            <h2 className="text-xl mb-4">
              Your cart is empty
            </h2>

            <Link
              to="/"
              className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded font-semibold"
            >
              Go Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-4">

              {cart.map((item) => (
                <div
                  key={item._id}
                  className="bg-white p-4 rounded-lg shadow flex flex-col md:flex-row items-center justify-between gap-4"
                >
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded"
                  />

                  {/* Info */}
                  <div className="flex-1">
                    <h2 className="font-semibold text-lg">
                      {item.name}
                    </h2>

                    <p className="text-gray-600">
                      ${item.price}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">

                    <button
                      onClick={() => decreaseQty(item._id)}
                      className="bg-gray-300 px-3 py-1 rounded"
                    >
                      -
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQty(item._id)}
                      className="bg-gray-300 px-3 py-1 rounded"
                    >
                      +
                    </button>

                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Remove
                  </button>
                </div>
              ))}

            </div>

            {/* Total Section */}
            <div className="mt-8 bg-white p-6 rounded-lg shadow text-right">
              <h2 className="text-2xl font-bold mb-4">
                Total: ${total.toFixed(2)}
              </h2>

              <Link
                to="/checkout"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded font-semibold"
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Cart;