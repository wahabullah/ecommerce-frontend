import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFavourites } from "../context/FavouriteContext";

type Product = {
  _id: string;
  name: string;
  price: number;
  image: string;
};

function ProductListing() {
  const { addToCart } = useCart();
  const { favourites, toggleFavourite } = useFavourites();

  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const productsPerPage = 20; // 🔥 20 PRODUCTS PER PAGE

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await API.get<Product[]>("/products");
        setProducts(data);
      } catch (error) {
        console.log("Error fetching products");
      }
    };

    fetchProducts();
  }, []);

  // Pagination
  const totalPages = Math.ceil(products.length / productsPerPage);

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;

  const currentProducts = products.slice(indexOfFirst, indexOfLast);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-2xl font-bold mb-6">
        All Products
      </h1>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {currentProducts.map((product) => {
          const isFavourite = favourites.some(
            (f: any) => f._id === product._id
          );

          return (
            <div
              key={product._id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition flex flex-col"
            >

              <button
                onClick={() => toggleFavourite(product)}
                className="self-end text-xl"
              >
                {isFavourite ? "❤️" : "🤍"}
              </button>

              {/* CLICK → PRODUCT DETAILS */}
              <Link to={`/product/${product._id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-40 w-full object-cover rounded"
                />

                <h2 className="mt-3 font-semibold">
                  {product.name}
                </h2>
              </Link>

              <p className="font-bold mt-2">
                ${product.price}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="mt-auto bg-yellow-400 hover:bg-yellow-500 py-2 rounded font-semibold"
              >
                Add to Cart
              </button>

            </div>
          );
        })}

      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-10 gap-2">

          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`px-4 py-2 rounded border ${
                currentPage === index + 1
                  ? "bg-black text-white"
                  : "bg-white"
              }`}
            >
              {index + 1}
            </button>
          ))}

        </div>
      )}

    </div>
  );
}

export default ProductListing;