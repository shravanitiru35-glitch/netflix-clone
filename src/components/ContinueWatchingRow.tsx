import useContinueWatching from "../hooks/useContinueWatching";

const ContinueWatchingRow = () => {
  const { watched, removeFromContinue } = useContinueWatching();

  if (!watched.length) return null;

  return (
    <div className="row">
      <h2 className="row-title">▶️ Continue Watching</h2>

      <div className="row-posters">
        {watched.map((movie) => (
          <div className="netflix-card" key={movie.id}>
            <img
              className="row-poster"
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              alt={movie.title}
            />

            {/* ❌ REMOVE */}
            <button
              className="heart-btn"
              onClick={() => removeFromContinue(movie.id)}
            >
              ❌
            </button>

            {/* 🔴 PROGRESS BAR */}
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${movie.progress || 0}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContinueWatchingRow;