import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.logoContainer}>
        <img src="/logo.png" alt="App Logo" style={styles.logo} />
        <h1 style={styles.title}>🎬 MovieApp</h1>
      </div>

      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <Link to="/my-list" style={styles.link}>
          My List
        </Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 30px",
    backgroundColor: "#181818",
    borderBottom: "2px solid #333",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  logo: {
    width: "50px",
    height: "50px",
    borderRadius: "8px",
    objectFit: "contain",
  },
  title: {
    color: "#fff",
    fontSize: "1.8rem",
    fontWeight: "bold",
    margin: 0,
  },
  nav: {
    display: "flex",
    gap: "25px",
  },
  link: {
    color: "#1e90ff",
    textDecoration: "none",
    fontSize: "1.1rem",
    fontWeight: "bold",
    transition: "color 0.3s ease",
  },
};
