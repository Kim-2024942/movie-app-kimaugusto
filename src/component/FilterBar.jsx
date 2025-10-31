import React from "react";

export default function FilterBar({ filters, setFilters }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="filter-bar" style={{ marginBottom: "20px" }}>
      <select name="genre" value={filters.genre} onChange={handleChange}>
        <option value="">All Genres</option>
        <option value="Action">Action</option>
        <option value="Adventure">Adventure</option>
        <option value="Drama">Drama</option>
        <option value="Sci-Fi">Sci-Fi</option>
      </select>

      <select name="year" value={filters.year} onChange={handleChange}>
        <option value="">All Years</option>
        <option value="1977">1977</option>
        <option value="2005">2005</option>
        <option value="2012">2012</option>
      </select>

      <select name="rating" value={filters.rating} onChange={handleChange}>
        <option value="">All Ratings</option>
        <option value="7">7+</option>
        <option value="8">8+</option>
      </select>

      <select name="category" value={filters.category} onChange={handleChange}>
        <option value="">All Categories</option>
        <option value="Popular">Popular</option>
        <option value="Drama">Drama</option>
        <option value="Classic">Classic</option>
      </select>
    </div>
  );
}
