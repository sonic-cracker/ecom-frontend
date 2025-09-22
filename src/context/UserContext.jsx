import React, { createContext, useContext, useState } from "react";
import axios from "axios";

// Create the context
const UserContext = createContext();

// Export a hook to access the context
export const useUserContext = () => useContext(UserContext);

// Provider component
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const login = async (userData) => {
    try {
      // Fetch order history using user ID
      const response = await axios.get(`http://localhost:8000/orders/history/${user.id}`);
      const orderHistory = response.data;

      const updatedUser = {
        ...userData,
        email: userData.email || "",
        orderHistory: orderHistory || [],
      };

      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (error) {
      console.error("Failed to fetch order history:", error);
      // If fetching order history fails, still set user without it
      const fallbackUser = {
        ...userData,
        email: userData.email || "",
        orderHistory: [],
      };
      setUser(fallbackUser);
      localStorage.setItem("user", JSON.stringify(fallbackUser));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}; 