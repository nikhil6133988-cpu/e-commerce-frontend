import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/products/${product._id}`)}
      className="border rounded p-4 cursor-pointer hover:shadow-lg transition"
    >
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover" />
      <h2 className="font-bold">{product.name}</h2>
      <p>₹{product.price}</p>
    </div>
  );
}

export default ProductCard;