import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import SearchBar from "./component/SearchBar";
import MovieList from "./component/MovieList";
import MovieDetails from "./component/MovieDetails";
import Footer from "./component/Footer";
import TrailerModal from "./component/TrailerModal";
import MyList from "./component/MyList";

const OMDB_API_KEY = "a2355c5f";

const LOCAL_MOVIES = [
  {
    imdbID: "local-1",
    Title: "Avengers",
    Year: "2012",
    Poster: "/Avengers.png",
    Genre: "Action, Adventure",
    Country: "USA",
    Director: "Joss Whedon",
    Cast: "Robert Downey Jr., Chris Evans, Scarlett Johansson",
    Synopsis: "Earth's mightiest heroes must come together to stop Loki.",
    Quality: "HD",
    Rating: "9.0",
    Trailer: "https://www.youtube.com/watch?v=eOrNdBpGMv8",
  },
  {
    imdbID: "local-2",
    Title: "Black Panther",
    Year: "2018",
    Poster: "/blackpanther.jpg",
    Genre: "Action, Sci-Fi",
    Country: "USA",
    Director: "Ryan Coogler",
    Cast: "Chadwick Boseman, Michael B. Jordan, Lupita Nyong'o",
    Synopsis: "T'Challa returns home to Wakanda to take his rightful place as king.",
    Quality: "HD",
    Rating: "8.5",
    Trailer: "https://www.youtube.com/watch?v=xjDjIWPwcPU",
  },
  {
    imdbID: "local-3",
    Title: "The Karate Kid",
    Year: "2010",
    Poster: "/karatekid.jpg",
    Genre: "Drama, Action",
    Country: "China, USA",
    Director: "Harald Zwart",
    Cast: "Jaden Smith, Jackie Chan",
    Synopsis: "A kid learns kung fu to stand up for himself.",
    Quality: "HD",
    Rating: "8.0",
    Trailer: "https://www.youtube.com/watch?v=XY8amUImEu0",
  },
  {
    imdbID: "local-4",
    Title: "Lord of War",
    Year: "2005",
    Poster: "/lordofwar.jpg",
    Genre: "Crime, Drama",
    Country: "USA",
    Director: "Andrew Niccol",
    Cast: "Nicolas Cage, Jared Leto",
    Synopsis: "An arms dealer confronts the morality of his work.",
    Quality: "HD",
    Rating: "8.2",
    Trailer: "https://www.youtube.com/watch?v=3CqymRQ1uUU",
  },
  {
    imdbID: "local-5",
    Title: "Squid Game",
    Year: "2021",
    Poster: "/squidgame.jpg",
    Genre: "Thriller, Drama",
    Country: "South Korea",
    Director: "Hwang Dong-hyuk",
    Cast: "Lee Jung-jae, Park Hae-soo, Jung Ho-yeon",
    Synopsis: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games.",
    Quality: "4K",
    Rating: "9.1",
    Trailer: "https://www.youtube.com/watch?v=oqxAJKy0ii4",
  },
  {
    imdbID: "local-6",
    Title: "Star Wars",
    Year: "1977",
    Poster: "/starwars.jpg",
    Genre: "Sci-Fi, Adventure",
    Country: "USA",
    Director: "George Lucas",
    Cast: "Mark Hamill, Harrison Ford, Carrie Fisher",
    Synopsis: "Luke Skywalker joins forces with a Jedi Knight and others to save the galaxy.",
    Quality: "HD",
    Rating: "9.2",
    Trailer: "https://www.youtube.com/watch?v=vZ734NWnAHA",
  },
];

export default function App() {
  const [movies, setMovies] = useState(LOCAL_MOVIES);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites") || "[]")
  );
  const [selectedTrailer, setSelectedTrailer] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [featuredMovie, setFeaturedMovie] = useState(null);

  // Set a random featured movie on mount
  useEffect(() => {
    const randomMovie = LOCAL_MOVIES[Math.floor(Math.random() * LOCAL_MOVIES.length)];
    setFeaturedMovie(randomMovie);
  }, []);

  // 🔍 Fetch movies from OMDb API
  const searchMovies = async (query) => {
    if (!query) {
      setMovies(LOCAL_MOVIES);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=${query}`
      );
      const data = await response.json();

      if (data.Search) {
        const combinedMovies = [
          ...LOCAL_MOVIES.filter((m) =>
            m.Title.toLowerCase().includes(query.toLowerCase())
          ),
          ...data.Search.map((movie) => ({
            ...movie,
            Poster:
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image",
            Trailer: "https://www.youtube.com/results?search_query=" + movie.Title + "+trailer",
          })),
        ];
        setMovies(combinedMovies);
      } else {
        const localOnly = LOCAL_MOVIES.filter((m) =>
          m.Title.toLowerCase().includes(query.toLowerCase())
        );
        setMovies(localOnly);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // ❤️ Add/remove movie from My List
  const handleToggleFavorite = (movie) => {
    const updatedFavorites = favorites.some((fav) => fav.imdbID === movie.imdbID)
      ? favorites.filter((fav) => fav.imdbID !== movie.imdbID)
      : [...favorites, movie];

    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
    <Router>
      <style>{`
        /* Global hover animations */
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(139, 0, 0, 0.5); }
          50% { box-shadow: 0 0 40px rgba(139, 0, 0, 0.8), 0 0 60px rgba(139, 0, 0, 0.6); }
        }
        
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        
        /* Hero button styles */
        .hero-btn {
          position: relative;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .hero-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s;
        }
        
        .hero-btn:hover::before {
          left: 100%;
        }
        
        .hero-btn:hover {
          transform: scale(1.05) translateY(-2px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.5);
        }
        
        .hero-btn:active {
          transform: scale(0.98) translateY(0);
        }
        
        /* Play button special effect */
        .play-btn {
          background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%);
          box-shadow: 0 4px 15px rgba(255,255,255,0.3);
        }
        
        .play-btn:hover {
          background: linear-gradient(135deg, #8b0000 0%, #ff0000 100%);
          color: white !important;
          box-shadow: 0 10px 30px rgba(139,0,0,0.6);
        }
        
        /* Add to list button effect */
        .list-btn {
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255,255,255,0.3);
        }
        
        .list-btn:hover {
          background: rgba(139,0,0,0.8) !important;
          border-color: #8b0000;
          box-shadow: 0 0 20px rgba(139,0,0,0.5);
        }
        
        /* Search bar container hover */
        .search-container {
          transition: all 0.3s ease;
        }
        
        .search-container:hover {
          background: rgba(30, 30, 30, 0.9) !important;
          box-shadow: 0 8px 32px rgba(139,0,0,0.2);
        }
        
        /* Featured movie hero hover effect */
        .hero-section {
          transition: all 0.5s ease;
        }
        
        .hero-section:hover {
          transform: scale(1.01);
        }
        
        .hero-content {
          transition: all 0.3s ease;
        }
        
        .hero-section:hover .hero-content {
          transform: translateX(10px);
        }
        
        /* Loading spinner */
        .spinner {
          animation: spin 1s linear infinite;
        }
        
        /* Movie card hover effects (apply to your MovieList component) */
        .movie-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }
        
        .movie-card:hover {
          transform: scale(1.08) translateY(-10px);
          z-index: 10;
          box-shadow: 0 20px 40px rgba(0,0,0,0.8), 0 0 20px rgba(139,0,0,0.5);
        }
        
        .movie-card:hover img {
          filter: brightness(1.2);
        }
        
        /* Smooth scroll behavior */
        * {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 12px;
        }
        
        ::-webkit-scrollbar-track {
          background: #0a0a0a;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #8b0000, #ff0000);
          border-radius: 6px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #ff0000, #8b0000);
        }
      `}</style>

      <div className="app-container" style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom, #0a0a0a 0%, #1a1a1a 100%)',
        position: 'relative'
      }}>
        {/* Animated background gradient */}
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(ellipse at top, rgba(139, 0, 0, 0.15) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(25, 25, 112, 0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <Header />

          {/* Hero Section with Featured Movie */}
          {featuredMovie && window.location.pathname === '/' && (
            <div className="hero-section" style={{
              position: 'relative',
              height: '70vh',
              background: `linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, #0a0a0a 100%), url(${featuredMovie.Poster})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'flex-end',
              padding: '40px',
              marginBottom: '30px',
              overflow: 'hidden'
            }}>
              {/* Overlay gradient on hover */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to right, rgba(139,0,0,0) 0%, rgba(139,0,0,0.3) 100%)',
                opacity: 0,
                transition: 'opacity 0.5s ease',
                pointerEvents: 'none'
              }} className="hero-overlay" />
              
              <div className="hero-content" style={{ maxWidth: '600px', position: 'relative', zIndex: 2 }}>
                <h1 style={{
                  fontSize: '3.5rem',
                  fontWeight: 'bold',
                  color: 'white',
                  marginBottom: '15px',
                  textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
                  transition: 'all 0.3s ease'
                }}>
                  {featuredMovie.Title}
                </h1>
                <div style={{
                  display: 'flex',
                  gap: '10px',
                  marginBottom: '15px',
                  alignItems: 'center'
                }}>
                  <span style={{
                    background: 'rgba(139,0,0,0.8)',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    color: 'white'
                  }}>
                    ⭐ {featuredMovie.Rating}
                  </span>
                  <span style={{
                    background: 'rgba(255,255,255,0.2)',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    color: 'white',
                    backdropFilter: 'blur(10px)'
                  }}>
                    {featuredMovie.Quality}
                  </span>
                  <span style={{
                    color: '#ccc',
                    fontSize: '0.9rem'
                  }}>
                    {featuredMovie.Year}
                  </span>
                </div>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#e0e0e0',
                  marginBottom: '20px',
                  textShadow: '1px 1px 4px rgba(0,0,0,0.8)',
                  lineHeight: '1.6'
                }}>
                  {featuredMovie.Synopsis}
                </p>
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                  <button 
                    className="hero-btn play-btn"
                    onClick={() => setSelectedTrailer(featuredMovie.Trailer)} 
                    style={{
                      padding: '12px 35px',
                      fontSize: '1.1rem',
                      background: 'white',
                      color: 'black',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                    }}
                  >
                    ▶ Play Trailer
                  </button>
                  <button 
                    className="hero-btn list-btn"
                    onClick={() => handleToggleFavorite(featuredMovie)} 
                    style={{
                      padding: '12px 35px',
                      fontSize: '1.1rem',
                      background: 'rgba(128,128,128,0.5)',
                      color: 'white',
                      border: '2px solid rgba(255,255,255,0.5)',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                    }}
                  >
                    {favorites.some(f => f.imdbID === featuredMovie.imdbID) ? '✓ In My List' : '+ My List'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 🔍 SearchBar with enhanced styling */}
          <div className="search-container" style={{
            background: 'rgba(18, 18, 18, 0.8)',
            backdropFilter: 'blur(10px)',
            padding: '25px 40px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 100
          }}>
            <SearchBar onSearch={searchMovies} />
          </div>

          {/* Loading indicator */}
          {isLoading && (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              color: '#8b0000',
              fontSize: '1.2rem'
            }}>
              <div className="spinner" style={{
                display: 'inline-block',
                width: '40px',
                height: '40px',
                border: '4px solid rgba(139, 0, 0, 0.3)',
                borderTop: '4px solid #8b0000',
                borderRadius: '50%',
              }} />
              <p style={{ marginTop: '20px', fontWeight: 'bold' }}>Loading amazing content...</p>
            </div>
          )}

          <Routes>
            {/* 🏠 Home */}
            <Route
              path="/"
              element={
                <div style={{ padding: '20px 40px' }}>
                  <MovieList
                    movies={movies}
                    onAddToMyList={handleToggleFavorite}
                    onPlayTrailer={setSelectedTrailer}
                  />
                </div>
              }
            />

            {/* ❤️ My List */}
            <Route
              path="/my-list"
              element={
                <div style={{ padding: '20px 40px' }}>
                  <MyList
                    myList={favorites}
                    onRemove={(id) =>
                      handleToggleFavorite(favorites.find((m) => m.imdbID === id))
                    }
                  />
                </div>
              }
            />

            {/* 📄 Movie Details */}
            <Route
              path="/movie/:id"
              element={
                <MovieDetails
                  movies={movies}
                  onAddToMyList={handleToggleFavorite}
                />
              }
            />
          </Routes>

          <Footer />

          {/* 🎬 Trailer Modal */}
          {selectedTrailer && (
            <TrailerModal
              trailerUrl={selectedTrailer}
              onClose={() => setSelectedTrailer(null)}
            />
          )}
        </div>
      </div>
    </Router>
  );
}