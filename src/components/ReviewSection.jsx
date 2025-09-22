import React, { useState, useEffect } from "react";
import ReviewService from "../services/ReviewService";
import { FaStar } from "react-icons/fa";

const ReviewSection = ({ productId ,refresh}) => {
  const [reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    try {
      const res = await ReviewService.getReviews(productId);
      setReviews(res.data);
    } catch (err) {
      console.error("Error fetching reviews", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId,refresh]);

  return (
    <div className="mt-4">
      <h5 className="mb-3 border-bottom pb-2">Customer Reviews</h5>
      <div
        style={{ maxHeight: "300px", overflowY: "auto" }}
        className="p-3 border rounded bg-white"
      >
        {reviews.length === 0 ? (
          <p className="text-muted">No reviews yet.</p>
        ) : (
          reviews.map((review, index) => (
            <div key={index} className="mb-3 border-bottom pb-2">
              <strong>{review.username || "Anonymous"}</strong>
              <div>
                {[1, 2, 3, 4, 5].map((s) => (
                  <FaStar
                    key={s}
                    size={15}
                    color={s <= review.rating ? "#ffc107" : "#e4e5e9"}
                  />
                ))}
              </div>
              <p className="mb-0">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
