// src/components/SearchBar.jsx
import { useState } from "react";
import search_icon from "../assets/search.png";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(city);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="submit" className="search-btn" aria-label="Search city">
        <img src={search_icon} alt="Search Icon" />
      </button>
    </form>
  );
};

export default SearchBar;
