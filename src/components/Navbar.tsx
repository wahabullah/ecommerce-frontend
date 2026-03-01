import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import { jwtDecode } from "jwt-decode";

type Product = {
  _id: string;
  name: string;
  category: string;
  price: number;
  image: string;
};

function Navbar() {
  const navigate = useNavigate();
  const { cart } = useCart();

  const [openMenu, setOpenMenu] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [search, setSearch] = useState("");
  const [results, setResults] = useState<Product[]>([]);

  const token = localStorage.getItem("token");

  // Get user name from token
  let userName = "";
  if (token) {
    try {
      const decoded: any = jwtDecode(token);
      userName = decoded.name;
    } catch {
      userName = "";
    }
  }

  // Fetch products
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await API.get<Product[]>("/products");

        setAllProducts(data);

        const uniqueCategories: string[] = [
          ...new Set(data.map((p) => p.category)),
        ];

        setCategories(uniqueCategories);
      } catch (error) {
        console.log("Navbar fetch error");
      }
    };

    fetchData();
  }, []);

  // Live Search
  useEffect(() => {
    if (!search) {
      setResults([]);
      return;
    }

    const filtered = allProducts.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );

    setResults(filtered);
  }, [search, allProducts]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setProfileOpen(false);
    navigate("/login");
  };

  return (
    <div className="bg-black text-white relative z-50">
      <div className="flex justify-between items-center px-6 py-3">

        {/* LEFT */}
        <div className="flex items-center gap-6">

          {/* Mega Menu */}
          <div className="relative">
            <button
              onClick={() => setOpenMenu(!openMenu)}
              className="text-2xl"
            >
              ☰
            </button>

            {openMenu && (
              <div className="absolute top-10 left-0 bg-white text-black w-[600px] p-6 rounded shadow-lg grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold mb-2">Categories</h3>
                  {categories.map((cat, i) => (
                    <Link
                      key={i}
                      to={`/category/${cat}`}
                      onClick={() => setOpenMenu(false)}
                      className="block hover:text-blue-600"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to="/" className="text-xl font-bold">
            MyShop
          </Link>
        </div>

        {/* SEARCH */}
        <div className="relative w-80">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full p-2 text-black rounded"
          />

          {results.length > 0 && (
            <div className="absolute bg-white text-black w-full mt-1 rounded shadow-lg max-h-60 overflow-y-auto">
              {results.map((product) => (
                <Link
                  key={product._id}
                  to={`/product/${product._id}`}
                  onClick={() => setSearch("")}
                  className="block p-2 hover:bg-gray-200"
                >
                  {product.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-6">

          <Link to="/orders">Orders</Link>

          <Link to="/cart" className="relative">
            🛒 Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">
                {cart.length}
              </span>
            )}
          </Link>

          {token ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="bg-gray-700 px-3 py-1 rounded"
              >
                👤 {userName || "Profile"}
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 bg-white text-black w-44 rounded shadow-lg">
                  <Link
                    to="/favourites"
                    onClick={() => setProfileOpen(false)}
                    className="block p-2 hover:bg-gray-200"
                  >
                    My Favourites
                  </Link>

                  <Link
                    to="/orders"
                    onClick={() => setProfileOpen(false)}
                    className="block p-2 hover:bg-gray-200"
                  >
                    My Orders
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left p-2 hover:bg-gray-200"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login">Login</Link>
          )}

        </div>
      </div>
    </div>
  );
}

export default Navbar;