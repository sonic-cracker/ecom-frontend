import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../context/UserContext";
import axios from "axios";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout } = useUserContext();
  const [orders, setOrders] = useState([]);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [profileData,setProfileData]=useState("")

  
  useEffect(() => {
    if (!user?.id) return;

  const fetchProfile = async () => {
    try {
        const res = await fetch(`http://localhost:8000/users/profile/${user.id}`);
        const data = await res.json();
        setProfileData(data);
      } catch (error) {
        console.error("Failed to fetch profile", error);
      }
    };

    fetchProfile();
  }, [user]);


  // Fetch Order History
  useEffect(() => {
    if (user?.id) {
      axios
        .get(`http://localhost:8000/orders/history/${user.id}`)
        .then((res) => setOrders(res.data))
        .catch(() => setOrders([]));
    }
  }, [user]);

  // Handle Change Password
  const handleChangePassword = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8000/users/change-password", {
        user_id: user.id,
        old_password: oldPassword,
        new_password: newPassword,
      })
      .then(() => setMessage("Password changed successfully!"))
      .catch(() => setMessage("Failed to change password."));
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="bg-info-subtle min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold fs-4">ECOM STORE</span>
          <div className="d-flex">
            <button
              className="btn btn-light me-2"
              onClick={() => navigate("/store")}
            >
              Home
            </button>
            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Profile Section */}
      <div className="container mt-5">
        <div className="bg-white shadow rounded p-4 mx-auto" style={{ maxWidth: "600px" }}>
          <h3 className="text-center mb-4 text-primary">Your Profile</h3>

          {/* Avatar */}
          <div className="text-center mb-4">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username || "User")}`}
              alt="avatar"
              className="rounded-circle"
              width="100"
             height="100"
            />
          </div>

          <div className="mb-2"><strong>Username:</strong> {user?.username}</div>
          <p><strong>Email:</strong> {profileData.email}</p>


          {/* Order History */}
          <div className="mt-4">
            <h5 className="text-secondary">🛒 Order History</h5>
            {orders.length === 0 ? (
              <p className="text-muted">No orders placed yet.</p>
            ) : (
              <ul className="list-group">
                {orders.map((order, index) => (
                  <li key={index} className="list-group-item">
                    {order.product_name} × {order.quantity} — ₹{order.total_price}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Change Password */}
          <div className="mt-5">
            <h5 className="text-secondary">🔒 Change Password</h5>
            <form onSubmit={handleChangePassword}>
              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Current Password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-100">Update Password</button>
            </form>
            {message && <div className="mt-2 text-center text-success">{message}</div>}
          </div>

          <div className="text-center mt-4">
            <small className="text-muted">Your profile details are secure and editable anytime.</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
