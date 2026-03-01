import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function CategoryPage() {
  const { category } = useParams();

  const [products, setProducts] = useState<any[]>([]);
  const [price, setPrice] = useState(1000);
  const [brand, setBrand] = useState("All");

  useEffect(() => {
    const fetch = async () => {
      const { data } = await API.get("/products");
      setProducts(
        data.filter((p: any) => p.category === category)
      );
    };

    fetch();
  }, [category]);

  const brands = [
    "All",
    ...new Set(products.map((p) => p.brand)),
  ];

  let filtered = products.filter((p) => p.price <= price);

  if (brand !== "All") {
    filtered = filtered.filter((p) => p.brand === brand);
  }

  return (
    <div className="flex p-8 gap-8">

      {/* Sidebar Filters */}
      <div className="w-64 bg-white p-6 rounded shadow">

        <h2 className="font-bold mb-4">Filters</h2>

        {/* Price Slider */}
        <div>
          <label>Max Price: ${price}</label>
          <input
            type="range"
            min="0"
            max="2000"
            value={price}
            onChange={(e) =>
              setPrice(Number(e.target.value))
            }
            className="w-full"
          />
        </div>

        {/* Brand */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2">
            Brand
          </h3>
          {brands.map((b, i) => (
            <div key={i}>
              <input
                type="radio"
                name="brand"
                value={b}
                onChange={() => setBrand(b)}
              />{" "}
              {b}
            </div>
          ))}
        </div>
      </div>

      {/* Products */}
      <div className="grid grid-cols-3 gap-6 flex-1">
        {filtered.map((p) => (
          <div
            key={p._id}
            className="bg-white p-4 rounded shadow"
          >
            <img
              src={p.image}
              className="h-40 w-full object-cover rounded"
            />
            <h3 className="mt-3 font-semibold">
              {p.name}
            </h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;