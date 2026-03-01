import { useEffect, useState } from "react";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import { useFavourites } from "../context/FavouriteContext";
import { Link } from "react-router-dom";

type Product = {
  _id: string;
  name: string;
  price: number;
  image: string;
};

function Home() {
  const { addToCart } = useCart();
  const { favourites, toggleFavourite } = useFavourites();

  const [products, setProducts] = useState<Product[]>([]);
  const [sortOrder, setSortOrder] = useState<string>("none");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const productsPerPage = 8;

  // Fetch Products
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

  // Sorting
  const sortedProducts = [...products];

  if (sortOrder === "low") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sortOrder === "high") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  // Pagination
  const totalPages = Math.ceil(
    sortedProducts.length / productsPerPage
  );

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;

  const currentProducts = sortedProducts.slice(
    indexOfFirst,
    indexOfLast
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HERO BANNER */}
      <div className="relative">
        <img
          src="https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg"
          alt="banner"
          className="w-full h-[400px] object-cover"
        />

        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold">
            Discover Amazing Products
          </h1>
        </div>
      </div>

      <div className="p-6">

        {/* Sort */}
        <div className="flex justify-end mb-6">
          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value);
              setCurrentPage(1);
            }}
            className="border p-2 rounded-lg"
          >
            <option value="none">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {currentProducts.map((product) => {
            const isFavourite = favourites.some(
              (f: any) => f._id === product._id
            );

            return (
              <div
                key={product._id}
                className="bg-white rounded-xl shadow hover:shadow-xl transition duration-300 p-4 flex flex-col"
              >

                {/* Favourite */}
                <button
                  onClick={() => toggleFavourite(product)}
                  className="self-end text-xl"
                >
                  {isFavourite ? "❤️" : "🤍"}
                </button>

                {/* Clickable Product */}
                <Link to={`/product/${product._id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-40 w-full object-cover rounded-lg"
                  />

                  <h2 className="mt-4 font-semibold text-lg">
                    {product.name}
                  </h2>
                </Link>

                <p className="font-bold mt-2">
                  ${product.price}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="mt-auto bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-lg transition duration-300"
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
    </div>
  );
}

export default Home;