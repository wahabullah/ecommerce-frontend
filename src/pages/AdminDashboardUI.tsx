import { useEffect, useState } from "react";
import API from "../services/api";

type Product = {
  _id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  stock: number;
};

function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  const fetchProducts = async () => {
    const { data } = await API.get("/products");
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    await API.post("/products", {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    });

    fetchProducts();
  };

  const handleDelete = async (id: string) => {
    await API.delete(`/products/${id}`);
    fetchProducts();
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">

      <h1 className="text-2xl font-bold mb-6">
        Admin Dashboard
      </h1>

      {/* Add Product */}
      <div className="bg-white p-6 rounded shadow mb-8">

        <h2 className="font-semibold mb-4">Add Product</h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            name="price"
            placeholder="Price"
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            name="category"
            placeholder="Category"
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            name="image"
            placeholder="Image URL"
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            name="stock"
            placeholder="Stock"
            onChange={handleChange}
            className="border p-2 rounded"
          />

        </div>

        <button
          onClick={handleAdd}
          className="mt-4 bg-black text-white px-6 py-2 rounded"
        >
          Add Product
        </button>

      </div>

      {/* Product List */}
      <div className="grid md:grid-cols-3 gap-6">

        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white p-4 rounded shadow"
          >

            <img
              src={product.image}
              className="h-32 w-full object-cover rounded"
            />

            <h3 className="font-semibold mt-2">
              {product.name}
            </h3>

            <p>${product.price}</p>

            <button
              onClick={() => handleDelete(product._id)}
              className="mt-2 bg-red-500 text-white px-4 py-1 rounded"
            >
              Delete
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default AdminDashboard;