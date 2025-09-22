import React, { useEffect, useState } from "react";
import { getCartItems, removeCartItem } from "../services/CartService";
import { useUserContext } from "../context/UserContext";
import { Container, Row, Col, Card, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { confirmOrder } from "../services/OrderService";
import { useCartContext } from "../context/CartContext";
import { HouseFill } from "react-bootstrap-icons";

const CartPage = () => {
  const { user } = useUserContext();
  const { cartItems, setCartItems } = useCartContext();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.id) {
      loadCartItems(user.id);
    } else {
      setError("User not logged in.");
    }
  }, [user]);

  const handleConfirm = async () => {
  try {
    await confirmOrder(user.id);        // Backend saves order
    setCartItems([]);                   // Clear cart in context
    navigate("/dashboard");             // Navigate to dashboard (no state needed)
  } catch (err) {
    alert("Order confirmation failed.");
  }
};

  const loadCartItems = async (userId) => {
    try {
      const data = await getCartItems(userId);
      setCartItems(data);
    } catch (err) {
      console.error("Error fetching cart:", err);
      setError("Failed to load cart items.");
    }
  };

  const handleRemove = async (cartId) => {
    try {
      await removeCartItem(cartId);
      loadCartItems(user.id);
    } catch (err) {
      console.error("Error removing item:", err);
      setError("Failed to remove item.");
    }
  };

  const total = cartItems.reduce((acc, item) => acc + item.total_price, 0);
  const formattedTotal = total.toFixed(2);

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-light px-4" style={{ backgroundColor: "#cce6ff" }}>
        <span className="navbar-brand fw-bold">ECOM STORE</span>
        <div className="d-flex align-items-center gap-2">

          {/* Home Button - Blue Outline */}
          <button
            onClick={() => navigate("/store")}
            className="btn btn-sm d-inline-flex align-items-center"
            style={{
              color: "#3399ff",
              border: "1px solid #3399ff",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#3399ff";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#3399ff";
            }}
          >
            <HouseFill size={16} className="me-1" />
            Home
          </button>

          {/* My Orders Button - Violet Outline */}
          <button
            onClick={() => navigate("/dashboard")}
            className="btn btn-sm d-inline-flex align-items-center"
            style={{
              color: "mediumpurple",
              border: "1px solid mediumpurple",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "mediumpurple";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "mediumpurple";
            }}
          >
            <i className="bi bi-bag-check me-1" style={{ fontSize: "1rem" }}></i>
            My Orders
          </button>

          {/* Profile Button - Teal Outline */}
          <button
            onClick={() => navigate("/profile")}
            className="btn btn-sm d-inline-flex align-items-center"
            style={{
              color: "#20c997",
              border: "1px solid #20c997",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#20c997";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#20c997";
            }}
          >
            <i className="bi bi-person-circle me-1" style={{ fontSize: "1rem" }}></i>
            Profile
          </button>

        </div>
      </nav>

      {/* Main Cart Section */}
      <Container className="mt-4">
        {error && <Alert variant="danger">{error}</Alert>}

        {cartItems.length === 0 ? (
          <p className="text-center text-muted fs-5">Your cart is empty.</p>
        ) : (
          <>
            <h3 className="fw-bold text-primary mb-4">Your Cart</h3>
            <Row>
              {cartItems.map((item) => (
                <Col md={6} lg={4} key={item.cart_id} className="mb-4">
                  <Card className="shadow-sm h-100 border border-light rounded-4">
                    {item.image ? (
                      <Card.Img
                        variant="top"
                        src={item.image}
                        alt={item.product_name}
                        style={{ height: "180px", objectFit: "cover" }}
                        className="rounded-top"
                      />
                    ) : (
                      <div
                        className="d-flex align-items-center justify-content-center bg-light text-muted"
                        style={{ height: "180px" }}
                      >
                        No Image Available
                      </div>
                    )}
                    <Card.Body>
                      <Card.Title>{item.product_name}</Card.Title>
                      <Card.Text>
                        <strong>Price:</strong> ₹{item.price_per_item} <br />
                        <strong>Quantity:</strong> {item.quantity} <br />
                        <strong>Total:</strong>{" "}
                        <span className="text-success fw-semibold">₹{item.total_price}</span>
                      </Card.Text>
                      <div className="d-grid">
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleRemove(item.cart_id)}
                        >
                          Remove from Cart
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Total and Confirm Orders button */}
            <div className="mt-4 text-end">
              <h5>
                Total Amount:{" "}
                <span className="text-success fw-bold fs-5">₹{formattedTotal}</span>
              </h5>
              <Button variant="success" className="mt-2 px-4" onClick={handleConfirm}>
                Confirm Orders
              </Button>
            </div>
          </>
        )}
      </Container>
    </div>
  );
};

export default CartPage;
