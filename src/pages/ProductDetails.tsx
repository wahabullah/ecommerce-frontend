import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { useCart } from "../context/CartContext";

type Product = {
  _id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  stock: number;
  discount?: number;
};

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <div className="p-6">Loading...</div>;

  const discountedPrice =
    product.discount
      ? product.price - (product.price * product.discount) / 100
      : product.price;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg grid md:grid-cols-2 gap-10">

        {/* Image Section */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[450px] object-cover rounded-lg hover:scale-105 transition"
          />
        </div>

        {/* Details Section */}
        <div>

          <h1 className="text-3xl font-bold mb-2">
            {product.name}
          </h1>

          <p className="text-gray-500 mb-4">
            Category: {product.category}
          </p>

          {/* Discount */}
          {product.discount && product.discount > 0 && (
            <span className="bg-red-500 text-white px-3 py-1 rounded text-sm">
              {product.discount}% OFF
            </span>
          )}

          {/* Price */}
          <div className="mt-4 text-2xl font-bold">

            {product.discount ? (
              <>
                <span className="line-through text-gray-400 mr-3">
                  ${product.price}
                </span>
                <span className="text-red-600">
                  ${discountedPrice.toFixed(2)}
                </span>
              </>
            ) : (
              <>${product.price}</>
            )}

          </div>

          {/* Stock */}
          <p className="mt-3">
            {product.stock > 0 ? (
              <span className="text-green-600 font-semibold">
                In Stock
              </span>
            ) : (
              <span className="text-red-600 font-semibold">
                Out of Stock
              </span>
            )}
          </p>

          {/* Description */}
          <p className="mt-6 text-gray-700">
            {product.description}
          </p>

          {/* Add to Cart */}
          <button
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className="mt-6 bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded font-semibold disabled:opacity-50"
          >
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;