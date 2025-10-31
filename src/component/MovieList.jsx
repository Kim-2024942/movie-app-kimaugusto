import React, { useState } from "react";
import { Link } from "react-router-dom";
import TrailerModal from "./TrailerModal";

export default function MovieList({ movies, onAddToMyList }) {
  const [selectedTrailer, setSelectedTrailer] = useState(null);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🎬 Movie Collection</h2>
      <div style={styles.grid}>
        {movies.map((movie) => (
          <div key={movie.imdbID} style={styles.card}>
            <img src={movie.Poster} alt={movie.Title} style={styles.poster} />
            <h3 style={styles.title}>{movie.Title}</h3>
            <p style={styles.text}>Genre: {movie.Genre}</p>
            <p style={styles.text}>Release: {movie.Year}</p>

            <div style={styles.buttons}>
              <button onClick={() => setSelectedTrailer(movie.Trailer)} style={styles.trailerBtn}>
                🎥 Watch Trailer
              </button>
              <button onClick={() => onAddToMyList(movie)} style={styles.addBtn}>
                ➕ Add to My List
              </button>
              <Link to={`/movie/${movie.imdbID}`} style={styles.detailsBtn}>
                ℹ️ Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      {selectedTrailer && (
        <TrailerModal trailerUrl={selectedTrailer} onClose={() => setSelectedTrailer(null)} />
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    textAlign: "center",
    backgroundColor: "#121212",
    color: "#fff",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#1f1f1f",
    borderRadius: "10px",
    padding: "15px",
    boxShadow: "0 0 10px rgba(0,0,0,0.5)",
  },
  poster: {
    width: "100%",
    borderRadius: "8px",
  },
  title: {
    fontSize: "1.2rem",
    margin: "10px 0 5px 0",
  },
  text: {
    fontSize: "0.9rem",
    color: "#ccc",
  },
  buttons: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginTop: "10px",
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
  detailsBtn: {
    color: "#00e676",
    textDecoration: "none",
    padding: "8px",
    backgroundColor: "#222",
    borderRadius: "5px",
  },
};
