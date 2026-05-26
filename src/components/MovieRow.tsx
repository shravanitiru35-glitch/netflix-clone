import { useRef } from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "../hooks/useMovies";

interface Props {
  title: string;
  movies: Movie[];
  onPlay: (id: string) => void;
  onWatch?: (movie: Movie) => void;
}

export default function MovieRow({ title, movies, onPlay, onWatch }: Props) {
  const rowRef = useRef<HTMLDivElement | null>(null);

  const scroll = (dir: "left" | "right") => {
    if (!rowRef.current) return;

    rowRef.current.scrollBy({
      left: dir === "left" ? -600 : 600,
      behavior: "smooth",
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!rowRef.current) return;

    const rect = rowRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;

    if (x < 80) rowRef.current.scrollLeft -= 10;
    else if (rect.width - x < 80) rowRef.current.scrollLeft += 10;
  };

  return (
    <div className="relative mb-10 group">
      <h2 className="text-xl font-bold mb-4 px-4">{title}</h2>

      <button
        onClick={() => scroll("left")}
        className="absolute left-2 top-1/2 z-10 bg-black/60 text-white p-2 opacity-0 group-hover:opacity-100 transition"
      >
        ◀
      </button>

      <button
        onClick={() => scroll("right")}
        className="absolute right-2 top-1/2 z-10 bg-black/60 text-white p-2 opacity-0 group-hover:opacity-100 transition"
      >
        ▶
      </button>

      <div
        ref={rowRef}
        onMouseMove={handleMouseMove}
        className="flex gap-4 overflow-x-auto scroll-smooth px-4"
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onPlay={onPlay}
            onWatch={onWatch}
          />
        ))}
      </div>
    </div>
  );
}
