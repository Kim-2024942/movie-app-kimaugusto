import React from "react";
import MovieCard from "./MovieCard";

export default function RelatedMovies({ currentMovie, movies }) {
  const related = movies.filter(
    (m) =>
      m.imdbID !== currentMovie.imdbID &&
      m.Genre.split(", ").some((g) => currentMovie.Genre.includes(g))
  );

  if (related.length === 0) return null;

  return (
    <div>
      <h2>Related Movies</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {related.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} favorites={[]} onToggleFavorite={() => {}} />
        ))}
      </div>
    </div>
  );
}
