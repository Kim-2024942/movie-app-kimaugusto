import React from "react";
import { Link } from "react-router-dom";

export default function MyList({ myList, onRemove }) {
  return (
    <div style={styles.container}>
      <h2>❤️ My Movie List</h2>
      {myList.length === 0 ? (
        <p>No movies added yet!</p>
      ) : (
        <div style={styles.grid}>
          {myList.map((movie) => (
            <div key={movie.imdbID} style={styles.card}>
              <img src={movie.Poster} alt={movie.Title} style={styles.poster} />
              <h3>{movie.Title}</h3>
              <Link to={`/movie/${movie.imdbID}`} style={styles.detailsBtn}>
                ℹ️ Details
              </Link>
              <button onClick={() => onRemove(movie.imdbID)} style={styles.removeBtn}>
                ❌ Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    background: "#121212",
    color: "#fff",
    padding: "20px",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    background: "#1f1f1f",
    borderRadius: "10px",
    padding: "10px",
  },
  poster: {
    width: "100%",
    borderRadius: "8px",
  },
  detailsBtn: {
    color: "#00e676",
    textDecoration: "none",
  },
  removeBtn: {
    backgroundColor: "#ff4c4c",
    border: "none",
    padding: "8px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "5px",
  },
};
