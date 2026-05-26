import { useState, useRef } from "react";
import type { Movie } from "../hooks/useMovies";
import { getTrailer } from "../utils/getTrailer";

interface Props {
  movie: Movie;
  onPlay: (videoId: string) => void;
  onWatch?: (movie: Movie) => void;
}

export default function MovieCard({ movie, onPlay, onWatch }: Props) {
  const [previewKey, setPreviewKey] = useState<string | null>(null);
  const [muted, setMuted] = useState(true);

  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    hoverTimer.current = setTimeout(async () => {
      if (!previewKey) {
        const key = await getTrailer(movie.id);
        setPreviewKey(key);
      }
    }, 300);
  };

  const handleMouseLeave = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };

  const handleClick = () => {
    onWatch?.(movie);

    if (previewKey) {
      onPlay(previewKey);
    }
  };

  return (
    <div
      className="
        relative
        min-w-[180px]
        flex-shrink-0
        cursor-pointer
        transition-all
        duration-300
        hover:scale-110
        hover:z-50
        hover:-translate-y-2
      "
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <img
        className="w-full h-[100px] object-cover rounded"
        src={`https://image.tmdb.org/t/p/w300${movie.backdrop_path}`}
        alt={movie.title}
      />

      {previewKey && (
        <div className="absolute inset-0 bg-black/80 rounded overflow-hidden">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${previewKey}?autoplay=1&mute=${
              muted ? 1 : 0
            }&controls=0`}
            allow="autoplay"
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              setMuted(!muted);
            }}
            className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded"
          >
            {muted ? "🔇" : "🔊"}
          </button>
        </div>
      )}

      <div className="p-2">
        <p className="text-xs text-white truncate">{movie.title}</p>
      </div>
    </div>
  );
}
