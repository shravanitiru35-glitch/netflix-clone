import { useEffect, useRef, useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import useLazyLoad from "../hooks/useLazyLoad";

const Row = ({ title, fetchUrl }: any) => {
  const [movies, setMovies] = useState<any[]>([]);
  const navigate = useNavigate();

  const rowRef = useRef<HTMLDivElement>(null);

  // 🧠 Lazy load trigger
  const { ref, isVisible } = useLazyLoad();

  // 🎬 Fetch movies ONLY when visible
  useEffect(() => {
    if (!isVisible) return;

    const fetchData = async () => {
      try {
        const res = await axios.get(fetchUrl);
        const results = res?.data?.results;

        if (Array.isArray(results)) {
          setMovies(results);
        } else {
          setMovies([]);
        }
      } catch (err) {
        console.log("Row fetch error:", err);
        setMovies([]);
      }
    };

    fetchData();
  }, [fetchUrl, isVisible]);

  // 🎯 Navigate to detail page
  const handleClick = (movie: any) => {
    navigate(`/movie/${movie.id}`);
  };

  // 🖱️ Drag scroll (desktop Netflix feel)
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  const startDrag = (e: any) => {
    isDown = true;
    startX = e.pageX - (rowRef.current?.offsetLeft || 0);
    scrollLeft = rowRef.current?.scrollLeft || 0;
  };

  const stopDrag = () => {
    isDown = false;
  };

  const onMove = (e: any) => {
    if (!isDown || !rowRef.current) return;

    e.preventDefault();

    const x = e.pageX - rowRef.current.offsetLeft;
    const walk = (x - startX) * 2;

    rowRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="row" ref={ref}>
      {/* TITLE */}
      <h2 className="row-title">{title}</h2>

      {/* ROW CONTAINER */}
      <div
        className="row-posters"
        ref={rowRef}
        onMouseDown={startDrag}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onMouseMove={onMove}
      >
        {/* MOVIES */}
        {movies.map((movie) => {
          if (!movie.poster_path) return null;

          return (
            <div className="netflix-card" key={movie.id}>
              <img
                className="row-poster"
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title || movie.name}
                onClick={() => handleClick(movie)}
              />

              {/* ❤️ placeholder action */}
              <button
                className="heart-btn"
                onClick={() => console.log("My List:", movie)}
              >
                ❤️
              </button>

              {/* overlay */}
              <div className="overlay" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Row;