import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const viewDetails = () => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div
      className="card h-100"
      onClick={viewDetails}
      style={{ cursor: "pointer" }}
    >
      {product.image && (
        <img
          src={product.image}
          className="card-img-top"
          alt={product.name}
          style={{ height: "200px", objectFit: "cover" }}
        />
      )}
      <div className="card-body">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">{product.description}</p>
        <p className="card-text">
          <strong>₹{product.price}</strong>
        </p>
        <p className="card-text">
          <span className="badge bg-secondary">{product.category}</span>
          <br />
          <span
            className={`badge ${
              product.in_stock ? "bg-success" : "bg-danger"
            }`}
          >
            {product.in_stock ? "In Stock" : "Out of Stock"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default ProductCard; 