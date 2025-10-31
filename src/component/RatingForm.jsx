import React, { useState, useEffect } from "react";

export default function RatingForm({ movieId }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(`feedback-${movieId}`) || "[]");
    setFeedbacks(stored);
  }, [movieId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newFeedback = { rating, comment, date: new Date().toLocaleString() };
    const updated = [...feedbacks, newFeedback];
    setFeedbacks(updated);
    localStorage.setItem(`feedback-${movieId}`, JSON.stringify(updated));
    setRating(0);
    setComment("");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Rate & Feedback</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Rating:
          <select value={rating} onChange={(e) => setRating(parseInt(e.target.value))}>
            <option value={0}>Select</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n} Star{n>1?'s':''}</option>
            ))}
          </select>
        </label>
        <br />
        <label>
          Comment:
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>

      <h3>Feedbacks:</h3>
      {feedbacks.length === 0 ? <p>No feedback yet.</p> :
        feedbacks.map((f, idx) => (
          <div key={idx} style={{ borderTop: "1px solid #ccc", marginTop: "5px", paddingTop: "5px" }}>
            <strong>{f.rating} Star{f.rating>1?'s':''}</strong> - {f.comment} <br />
            <small>{f.date}</small>
          </div>
        ))
      }
    </div>
  );
}
