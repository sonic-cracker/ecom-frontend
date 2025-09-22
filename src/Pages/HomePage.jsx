import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useUserContext } from "../context/UserContext";
import { useCartContext } from "../context/CartContext"; 
import { fetchProducts } from "../services/ProductService";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";

const HomePage = () => {
  const { user, logout } = useUserContext();
  const { cartItemCount } = useCartContext(); 
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
   
  useEffect(() => {
    const getProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
      }
    };

    getProducts();
  }, []);

  const filteredProducts =
    selectedCategory === "All" ? products
      : products.filter(
          (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-light px-4" style={{ backgroundColor: "#cce6ff" }}>
        <span className="navbar-brand fw-bold">ECOM STORE</span>
        <div className="d-flex align-items-center gap-3">
          <span className="fw-bold">Welcome, {user?.username || "guest"}</span>

         <Link to="/cart" className="btn btn-outline-success position-relative btn-sm">
  <i className="bi bi-cart-fill me-1"></i> Cart
  {cartItemCount > 0 && (
    <span
      className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
      style={{ fontSize: "0.6rem" }}
    >
      {cartItemCount}
    </span>
  )}
</Link>


          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => navigate("/profile")}
          >
            <i className="bi bi-person-circle me-1"></i> Profile
          </button>

          <button onClick={handleLogout} className="btn btn-outline-danger btn-sm">
            <i className="bi bi-box-arrow-right me-1"></i> Logout
          </button>
        </div>
      </nav>

      {/* Product Section */}
      <div className="container mt-4">
        <h2 className="text-primary fw-bold mb-4">Our Products</h2>

        {/* Filter Bar */}
        <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />

        <div className="row">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="col-md-4 mb-4" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            <p>No products available in this category.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;  