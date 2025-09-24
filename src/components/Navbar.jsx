import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow p-4 flex gap-4">
      <Link to="/">Home</Link>
      <Link to="/products">All Products</Link>
      <Link to="/add-product">Add Product</Link>
      <Link to="/login" className="mr-4">
        Login
      </Link>
      <Link to="/register"> Register</Link>
    </nav>
  );
}
