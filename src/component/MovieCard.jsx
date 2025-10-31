import React from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie, onToggleFavorite, favorites }) {
  const isFavorite = favorites.some((f) => f.imdbID === movie.imdbID);

  return (
    <div className="movie-card" style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "10px", margin: "10px", width: "200px" }}>
      <Link to={`/movie/${movie.imdbID}`}>
        <img src={movie.Poster} alt={movie.Title} style={{ width: "100%", borderRadius: "5px" }} />
      </Link>
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <button onClick={() => onToggleFavorite(movie)}>
        {isFavorite ? "Remove Favorite" : "Add Favorite"}
      </button>
    </div>
  );
}
