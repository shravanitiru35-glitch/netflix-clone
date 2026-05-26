import { useState } from "react";

import axios from "../api/axios";

type SearchBarProps = {
  setSearchResults: any;
};

const SearchBar = ({
  setSearchResults,
}: SearchBarProps) => {
  const [query, setQuery] = useState("");

  // SEARCH MOVIES
  const handleSearch = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!query) return;

    try {
      const response = await axios.get(
        `/search/movie?api_key=YOUR_TMDB_API_KEY&query=${query}`
      );

      setSearchResults(response.data.results);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      style={{
        display: "flex",
        justifyContent: "center",
        margin: "20px 0",
      }}
    >
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
        style={{
          width: "400px",
          padding: "12px",
          borderRadius: "6px",
          border: "none",
          outline: "none",
          fontSize: "16px",
        }}
      />

      <button
        type="submit"
        style={{
          marginLeft: "10px",
          padding: "12px 20px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;