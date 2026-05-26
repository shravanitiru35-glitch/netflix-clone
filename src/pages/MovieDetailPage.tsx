import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";

const MovieDetailPage = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await axios.get(`/movie/${id}`);
        setMovie(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchMovie();
  }, [id]);

  if (!movie) {
    return (
      <div
        style={{
          background: "black",
          color: "white",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        Loading...
      </div>
    );
  }

  return (
    <div
      style={{
        height: "100vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        color: "white",
        display: "flex",
        alignItems: "center",
        paddingLeft: "60px",
      }}
    >
      <div style={{ maxWidth: "600px" }}>
        <h1 style={{ fontSize: "50px" }}>
          {movie.title || movie.name}
        </h1>

        <p style={{ fontSize: "18px", marginTop: "20px" }}>
          {movie.overview}
        </p>

        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "16px",
            background: "red",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          ▶ Play
        </button>
      </div>
    </div>
  );
};

export default MovieDetailPage;