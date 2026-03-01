import { useEffect, useState } from "react";
import API from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/orders/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(data);
    };

    fetchOrders();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {orders.map((order: any) => (
        <div key={order._id} className="border p-4 mb-4 bg-white rounded">
          <p>Total: ${order.totalPrice}</p>
          <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}

export default MyOrders;