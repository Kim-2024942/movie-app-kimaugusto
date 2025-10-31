import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.input}
      />
      <button type="submit" style={styles.button}>🔍 Search</button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    justifyContent: "center",
    padding: "15px",
    backgroundColor: "#222",
  },
  input: {
    width: "60%",
    padding: "10px",
    borderRadius: "6px 0 0 6px",
    border: "1px solid #555",
    fontSize: "1rem",
  },
  button: {
    backgroundColor: "#1e90ff",
    border: "none",
    padding: "10px 20px",
    color: "#fff",
    borderRadius: "0 6px 6px 0",
    cursor: "pointer",
  },
};
