import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Table, Button, Form } from "react-bootstrap";
import { useUserContext } from "../context/UserContext";
import { HouseFill } from "react-bootstrap-icons";
import { getOrdersByUser } from "../services/OrderService";
import axios from "axios";

const DashboardPage = () => {
  const { user, logout } = useUserContext();
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const username = user?.username || "User";
  const [reviews, setReviews] = useState({});
  const [messages, setMessages] = useState({});

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    if (user?.id) {
      getOrdersByUser(user.id)
        .then((res) => {
          setOrders(res.data);
        })
        .catch((err) => {
          console.error("Failed to fetch confirmed orders", err);
        });
    }
  }, [user]);

  const totalAmount = orders.reduce((sum, item) => sum + item.total_price, 0);

  const handleReviewChange = (productId, field, value) => {
    setReviews((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: value,
      },
    }));
  };

  const handleSubmitReview = async (productId) => {
    const { rating, comment } = reviews[productId] || {};

    if (!rating || !comment?.trim()) {
      setMessages((prev) => ({
        ...prev,
        [productId]: "Please provide both rating and comment.",
      }));
      return;
    }

    try {
      await axios.post("http://localhost:8000/reviews/ratings", {
        user_id: user.id,
        product_id: productId,
        rating,
        comment,
      });

      setMessages((prev) => ({
        ...prev,
        [productId]: "Review submitted successfully!",
      }));

      // Clear local input after submission
      setReviews((prev) => ({
        ...prev,
        [productId]: { rating: 0, comment: "" },
      }));

      // Refresh orders to reflect submitted review
      const res = await getOrdersByUser(user.id);
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to submit review", err);
      setMessages((prev) => ({
        ...prev,
        [productId]: "Failed to submit review.",
      }));
    }
  };

  const renderStars = (productId, editable = false, savedRating = 0) => {
    const currentRating = reviews[productId]?.rating || 0;

    return (
      <div>
        {[1, 2, 3, 4, 5].map((i) => (
          <i
            key={i}
            className={`bi ${i <= (editable ? currentRating : savedRating)
              ? "bi-star-fill text-warning"
              : "bi-star text-secondary"
              }`}
            style={{
              fontSize: "1.2rem",
              marginRight: "2px",
              cursor: editable ? "pointer" : "default",
            }}
            onClick={() =>
              editable &&
              handleReviewChange(productId, "rating", i)
            }
          ></i>
        ))}
      </div>
    );
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-light px-4" style={{ backgroundColor: "#cce6ff" }}>
        <span className="navbar-brand fw-bold">ECOM STORE</span>
        <div className="ms-auto d-flex">
          <Link
            to="/store"
            className="btn btn-outline-dark me-2 d-inline-flex align-items-center"
          >
            <HouseFill size={20} className="me-1" /> Home
          </Link>
          <Link
            to="/cart"
            className="btn btn-outline-success btn-sm d-inline-flex align-items-center px-2 py-1"
            style={{ borderRadius: "0.25rem" }}
          >
            <i className="bi bi-cart-fill me-1" style={{ fontSize: "1rem" }}></i>
            Cart
          </Link>
        </div>
        <button onClick={handleLogout} className="btn btn-outline-danger btn-sm">
          <i className="bi bi-box-arrow-right me-1"></i> Logout
        </button>
      </nav>

      <Container className="mt-5 mb-5">
        <h3 className="mb-4">
          Thank you, <span className="text-primary">{username}</span>!
        </h3>
        <h5>Here is a summary of your confirmed orders:</h5>

        <Table striped bordered hover className="mt-4">
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price per item</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((item, index) => (
              <React.Fragment key={index}>
                <tr>
                  <td>{index + 1}</td>
                  <td>{item.product_name}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.price_per_item.toFixed(2)}</td>
                  <td>₹{item.total_price.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan="5" className="bg-light">
                    <div className="ms-3 mt-2 mb-3">
                      {item.review ? (
                        <>
                          <strong>Rating: </strong>
                          {renderStars(item.product_id, false, item.rating)}
                          <br />
                          <strong>Review: </strong>
                          <span className="fst-italic text-secondary">
                            "{item.review}"
                          </span>
                        </>
                      ) : (
                        <div className="p-3 border rounded bg-white">
                          <strong>Leave a review:</strong>
                          <div className="mt-2 mb-2">
                            {renderStars(item.product_id, true)}
                          </div>
                          <Form.Control
                            as="textarea"
                            rows={2}
                            placeholder="Write your comment"
                            value={reviews[item.product_id]?.comment || ""}
                            onChange={(e) =>
                              handleReviewChange(item.product_id, "comment", e.target.value)
                            }
                          />
                          <Button
                            variant="outline-primary"
                            size="sm"
                            className="mt-2"
                            onClick={() => handleSubmitReview(item.product_id)}
                          >
                            Submit Review
                          </Button>
                          {messages[item.product_id] && (
                            <div className="text-muted mt-1 fst-italic">
                              {messages[item.product_id]}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </Table>

        <h5 className="mt-4">
          Total Amount: <span className="text-success">₹{totalAmount.toFixed(2)}</span>
        </h5>

        <h4 className="text-center text-info mt-5">Happy Shopping :)</h4>
      </Container>
    </div>
  );
};

export default DashboardPage;
