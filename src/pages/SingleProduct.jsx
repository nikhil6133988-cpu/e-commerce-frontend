import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/v1/products/${id}`
        );
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  const handleBuy = () => {
    // Logic for buying (e.g., add to cart)
    toast("Product bought!");
  };

  const handleCart = () => {
    // Logic for buying (e.g., add to cart)
    toast("Product Added to cart");
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:8080/api/v1/products/${id}`);
      toast("Product deleted!");
      navigate("/products");
      // Optionally redirect or update UI
    } catch (err) {
      console.error(err);
    }
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="bg-gray-100 p-6 text-center shadow-lg rounded-lg">
      <img src={product.image} alt={product.name} className=" block mx-auto" />
      <div className="">
        <h2 className="text-center text-2xl font-semibold mb-2">{product.name}</h2>
        <p className="text-center font-medium mb-6">Price: ₹{product.price}</p>
        <div className="grid grid-cols-3 gap-4">
        <button
          onClick={handleBuy}
          className="font-bold border bg-green-100 text-green-600 hover:bg-amber-200 rounded border-neutral-200 py-2"
        >
          Buy 💳
        </button>
        <button
          onClick={() => handleDelete()}
          className="mx-3 font-bold bg-red-100 text-red-600 hove+++++++++++++++++++++++++r:bg-amber-200 border rounded border-neutral-200 py-2"
        >
          Delete
        </button>
        <button
          onClick={() => handleCart()}
          className="mx-3 font-bold bg-purple-100 text-purple-600 hover:bg-amber-200 border rounded border-neutral-200 py-2"
        >
          Cart
        </button>
        </div>
      </div>
    </div>
  );
}
