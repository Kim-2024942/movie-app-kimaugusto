import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import TrailerModal from "./TrailerModal";

export default function MovieDetails({ movies, onAddToMyList }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.imdbID === id);
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);
  const [trailerOpen, setTrailerOpen] = useState(false);

  if (!movie) return <p style={{ color: "#fff", padding: "20px" }}>Movie not found!</p>;

  const handleFeedback = (e) => {
    e.preventDefault();
    if (rating && comment) {
      setFeedbackList([...feedbackList, { rating, comment }]);
      setRating("");
      setComment("");
    }
  };

  const relatedMovies = movies.filter(
    (m) => m.Genre.split(",")[0] === movie.Genre.split(",")[0] && m.imdbID !== id
  );

  return (
    <div style={styles.container}>
      <img src={movie.Poster} alt={movie.Title} style={styles.poster} />
      <div style={styles.info}>
        <h1>{movie.Title}</h1>
        <p><b>Genre:</b> {movie.Genre}</p>
        <p><b>Country:</b> {movie.Country}</p>
        <p><b>Release:</b> {movie.Year}</p>
        <p><b>Director:</b> {movie.Director}</p>
        <p><b>Cast:</b> {movie.Cast}</p>
        <p><b>Quality:</b> {movie.Quality}</p>
        <p><b>Rating:</b> {movie.Rating}</p>
        <p><b>Synopsis:</b> {movie.Synopsis}</p>

        <div style={styles.actions}>
          <button onClick={() => setTrailerOpen(true)} style={styles.trailerBtn}>
            🎬 Watch Trailer
          </button>
          <button onClick={() => onAddToMyList(movie)} style={styles.addBtn}>
            ➕ Add to My List
          </button>
        </div>

        {/* Feedback Form */}
        <form onSubmit={handleFeedback} style={styles.form}>
          <h3>⭐ Rate & Leave Feedback</h3>
          <input
            type="number"
            min="1"
            max="10"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            placeholder="Rating (1-10)"
            required
            style={styles.input}
          />
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your feedback..."
            required
            style={styles.textarea}
          />
          <button type="submit" style={styles.submitBtn}>
            Submit Feedback
          </button>
        </form>

        {/* Display feedback */}
        {feedbackList.length > 0 && (
          <div style={styles.feedbackBox}>
            <h3>📝 User Feedback</h3>
            {feedbackList.map((fb, index) => (
              <p key={index}>⭐ {fb.rating}/10 - {fb.comment}</p>
            ))}
          </div>
        )}
      </div>

      {/* Related Movies */}
      <div style={styles.relatedSection}>
        <h2>🎞 Related Movies</h2>
        <div style={styles.relatedGrid}>
          {relatedMovies.map((rel) => (
            <Link key={rel.imdbID} to={`/movie/${rel.imdbID}`} style={styles.relatedCard}>
              <img src={rel.Poster} alt={rel.Title} style={{ width: "100%" }} />
              <p>{rel.Title}</p>
            </Link>
          ))}
        </div>
      </div>

      {trailerOpen && (
        <TrailerModal trailerUrl={movie.Trailer} onClose={() => setTrailerOpen(false)} />
      )}
    </div>
  );
}

const styles = {
  container: {
    color: "#fff",
    backgroundColor: "#121212",
    padding: "20px",
  },
  poster: {
    width: "300px",
    borderRadius: "10px",
  },
  info: {
    marginTop: "20px",
  },
  actions: {
    margin: "20px 0",
    display: "flex",
    gap: "10px",
  },
  trailerBtn: {
    backgroundColor: "#ff4c4c",
    border: "none",
    padding: "8px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  addBtn: {
    backgroundColor: "#1e90ff",
    border: "none",
    padding: "8px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  form: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
  },
  textarea: {
    padding: "8px",
    borderRadius: "5px",
  },
  submitBtn: {
    backgroundColor: "#00e676",
    border: "none",
    padding: "8px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  feedbackBox: {
    background: "#1f1f1f",
    padding: "10px",
    borderRadius: "5px",
    marginTop: "15px",
  },
  relatedSection: {
    marginTop: "40px",
  },
  relatedGrid: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  relatedCard: {
    textDecoration: "none",
    color: "#fff",
    width: "150px",
    textAlign: "center",
  },
};
