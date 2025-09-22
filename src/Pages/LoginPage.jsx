import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useUserContext } from "../context/UserContext";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useUserContext();
  const navigate = useNavigate();
  

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/users/login", {
        username,
        password,
      });

      login({ id: response.data.id, username: response.data.username });
      setTimeout(() => {
        navigate("/store");
      }, 100); 
    } 
    catch (err) {
      console.error("Login error:", err);
      setError("Invalid username or password.");
    }
  };



  return (
    <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: "#e6f0ff" }}>

      <div className="p-5 rounded bg-white shadow" style={{ width: "350px" }}>

        <h2 className="text-center mb-4 text-primary">ECOM STORE</h2>

        <form onSubmit={handleLogin}>

          <div className="form-group mb-3">
            <label>Username</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required/>
          </div>

          <div className="form-group mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required/>    
          </div>

          {error && <div className="alert alert-danger p-1">{error}</div>}

          <button type="submit" className="btn btn-primary w-100">Sign In</button>

        </form>

        <div className="mt-3 text-center">
          <small>New user? <Link to="/register">Register here</Link></small>
        </div>

      </div>

    </div>
  );
};

export default LoginPage; 