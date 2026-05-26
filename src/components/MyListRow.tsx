import { useEffect, useState } from "react";
import { getMyList } from "../utils/myList";

const MyListRow = () => {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    setMovies(getMyList());
  }, []);

  if (movies.length === 0) return null;

  return (
    <div style={{ color: "white", marginLeft: "20px" }}>
      <h2>My List</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        {movies.map((movie) => (
          <img
            key={movie.id}
            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
            style={{ width: "180px", borderRadius: "6px" }}
          />
        ))}
      </div>
    </div>
  );
};

export default MyListRow;