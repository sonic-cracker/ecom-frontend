import { useParams, useNavigate } from 'react-router-dom';
import { useUserContext } from '../context/UserContext';
import { addCartItem } from '../services/CartService';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { HouseFill } from 'react-bootstrap-icons';

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useUserContext();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [averageRating, setAverageRating] = useState(0);
  const [reviews, setReviews] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8000/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => setMessage("Failed to load product."));

    axios.get(`http://localhost:8000/reviews/${id}`)
      .then(res => {
        setReviews(res.data);
        if (res.data.length) {
          const avg = res.data.reduce((sum, r) => sum + r.rating, 0) / res.data.length;
          setAverageRating(avg);
        }
      });
  }, [id]);

  const handleAddToCart = async () => {
    if (!user || !user.id) {
      setMessage("You must be logged in to add items to the cart.");
      return;
    }

    const item = {
      user_id: user.id,
      product_id: parseInt(id),
      quantity: parseInt(quantity)
    };

    try {
      await addCartItem(item);
      setMessage("Added to cart successfully!");
    } catch {
      setMessage("Failed to add to cart.");
    }
  };

  if (!product) return <div className="container mt-5">Loading...</div>;

  return (
    <div className="container mt-4">
      {/* Navbar */}
      <nav className="navbar navbar-light px-4 mb-4" style={{ backgroundColor: "#cce6ff" }}>
        <span className="navbar-brand fw-bold">ECOM STORE</span>

        <div className="d-flex gap-2">
          {/* Home */}
          <button
            onClick={() => navigate("/store")}
            className="btn btn-outline-primary btn-sm d-inline-flex align-items-center"
          >
            <HouseFill size={16} className="me-1" />
            Home
          </button>

          {/* Cart */}
          <button
            onClick={() => navigate("/cart")}
            className="btn btn-outline-success btn-sm d-inline-flex align-items-center"
            style={{ color: "green", borderColor: "green" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "green";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "green";
            }}
          >
            <i className="bi bi-cart-fill me-1" style={{ fontSize: "1rem" }}></i>
            Cart
          </button>

          {/* Orders */}
          <button
            onClick={() => navigate("/dashboard")}
            className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center"
            style={{ color: "mediumpurple", borderColor: "mediumpurple" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "mediumpurple";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "mediumpurple";
            }}
          >
            <i className="bi bi-bag-check me-1" style={{ fontSize: "1rem" }}></i>
            See Reviews
          </button>
        </div>
      </nav>

      {/* Product Section */}
      <div className="row">
        {/* Left: Image & Add to Cart */}
        <div className="col-md-6 d-flex flex-column align-items-center">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded shadow-sm mb-4"
              style={{ maxHeight: '400px', objectFit: 'contain' }}
            />
          ) : (
            <div className="text-muted mb-4">No image available</div>
          )}

          <div className="w-75">
            <label htmlFor="quantity" className="form-label fw-semibold">Quantity:</label>
            <input
              type="number"
              id="quantity"
              className="form-control mb-3"
              min="1"
              max={product.in_stock}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
            />

            <button
              className="btn btn-primary w-100"
              onClick={handleAddToCart}
              disabled={quantity < 1 || quantity > product.in_stock}
            >
              Add to Cart
            </button>

            {message && (
              <div className="alert alert-info mt-3 text-center">
                {message}
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Info & Average Rating */}
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">{product.name}</h2>
          <p><strong>Description:</strong> {product.description}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Price:</strong> ₹{product.price}</p>
          <p><strong>Stock:</strong> {product.in_stock}</p>

          <div className="row mt-4">
            <div className="col-md-12 mb-3">
              <div className="p-4 bg-light border rounded shadow-sm h-100 text-center">
                <h5 className="text-primary fw-bold mb-3">⭐ Average Rating</h5>
                <h2 className="display-6 text-warning">{averageRating.toFixed(1)} / 5</h2>
                <p className="text-muted">{reviews.length} reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
