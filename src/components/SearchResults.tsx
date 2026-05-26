type SearchResultsProps = {
  movies: any[];
};

const SearchResults = ({
  movies,
}: SearchResultsProps) => {
  return (
    <div
      style={{
        padding: "20px",
        color: "white",
      }}
    >
      <h2>Search Results</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{
              width: "180px",
            }}
          >
            <img
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              alt={movie.title}
              style={{
                width: "100%",
                borderRadius: "8px",
              }}
            />

            <p>{movie.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;