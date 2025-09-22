import axios from "axios";

const BASE_URL = "http://localhost:8000/cart";

export const addCartItem = async (item) => {
  const response = await axios.post(`${BASE_URL}/add`, item);
  return response.data;
};

export const getCartItems = async (userId) => {
  try {
    const response = await axios.get(`${BASE_URL}/view/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Get cart items failed:", error);
    throw error;
  }
};

export const removeCartItem = async (cartId) => {
  try {
    const response = await axios.delete(`${BASE_URL}/remove/${cartId}`);
    return response.data;
  } catch (error) {
    console.error("Remove cart item failed:", error);
    throw error;
  }
};
