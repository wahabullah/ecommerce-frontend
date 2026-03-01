import axios from "axios";

const API = axios.create({
  baseURL: "https://ecommerce-gohv.onrender.com/api",
});

export default API;