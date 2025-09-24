import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/v1/products");
        setProducts(res.data.slice(0, 2)); // show first 2 as featured
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <img
        src="/logo.png"
        className="mx-auto mb-6 w-24  object-contain animate-bounce"
      />
      {/* Hero Section */}
      <div className=" bg-emerald-500 text-white py-20 text-center rounded-4xl">
        <h1 className="text-4xl font-bold mb-4 hover:text-amber-300 ">
          {" "}
          Welcome to E-commerce 🛒{" "}
        </h1>
        <p className="text-lg mb-6">shop latest product </p>
        <div className="space-x-4">
          <Link
            to="/products"
            className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold shadow hover:bg-gray-100"
          >
            Browse Products
          </Link>
          <Link
            to="/add-product"
            className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold shadow hover:bg-yellow-300"
          >
            Add Product
          </Link>
        </div>
      </div>

      {/* available Products */}
      <div className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-2xl font-bold mb-6">⭐ Search Products</h2>
        {products.length === 0 ? (
          <p>No products yet. Add some!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-2xl shadow-md p-4 text-center hover:shadow-lg transition"
              >
                <div className="h-32 bg-gray-100 flex items-center justify-center rounded-lg mb-3">
                  <span className="text-gray-400">📦</span>
                  <img src={p.image} alt={p.name} className="h-32 w-full object-contain"/>
                </div>
                <h3 className="font-semibold">{p.name}</h3>
                <p className="text-gray-600">₹{p.price}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
