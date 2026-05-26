import { useEffect, useState } from "react";
import axios from "../api/axios";
import requests from "../api/tmdb";

const HeroBanner = () => {
  const [movies, setMovies] = useState<any[]>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(requests.fetchTrending);
        setMovies(res.data.results.slice(0, 10));
      } catch (err) {
        console.log("Hero fetch error:", err);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) =>
        movies.length ? (prev + 1) % movies.length : 0
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  const movie = movies[index];

  if (!movie) return null;

  const bg = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "";

  return (
    <header
      style={{
        height: "500px",
        backgroundImage: bg
          ? `url(${bg})`
          : "linear-gradient(black, #111)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        display: "flex",
        alignItems: "center",
        paddingLeft: "60px",
      }}
    >
      <div style={{ maxWidth: "600px" }}>
        <h1>
          {movie.title || movie.name || "Loading..."}
        </h1>

        <p>
          {movie.overview || "No description available"}
        </p>
      </div>
    </header>
  );
};

export default HeroBanner;