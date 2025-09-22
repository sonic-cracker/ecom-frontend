import axios from "axios";

const API = "http://localhost:8000/reviews";

const ReviewService = {
  addReview: (reviewData) => axios.post(`${API}/ratings`, reviewData),
  getReviews: (productId) => axios.get(`${API}/${productId}`),
};

export default ReviewService;
