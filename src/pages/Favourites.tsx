import { useFavourites } from "../context/FavouriteContext";
import { useCart } from "../context/CartContext";

function Favourites() {
  const { favourites } = useFavourites();
  const { addToCart } = useCart();

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">
        My Favourites
      </h1>

      {favourites.length === 0 ? (
        <p>No favourite products yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {favourites.map((product: any) => (
            <div
              key={product._id}
              className="bg-white p-4 rounded shadow"
            >
              <img
                src={product.image}
                className="h-40 w-full object-cover rounded"
              />
              <h2 className="mt-3 font-semibold">
                {product.name}
              </h2>
              <p className="font-bold mt-2">
                ${product.price}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="mt-3 w-full bg-yellow-400 py-2 rounded"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourites;