
import axios from 'axios';

const API_URL = "http://localhost:8000"; // Update if different

export const confirmOrder = async (userId) => {
  return await axios.post(`${API_URL}/orders/confirm/${userId}`);
};

export const getOrdersByUser = async (userId) => {
  console.log("📡 Fetching confirmed orders for user ID:", userId);
   try {
    const res = await axios.get(`${API_URL}/orders/history/${userId}`);
    console.log("✅ Orders fetched successfully:", res.data);
    return res;
  } catch (error) {
    console.error("❌ Failed to fetch confirmed orders:", error);
    throw error;
  }
};

