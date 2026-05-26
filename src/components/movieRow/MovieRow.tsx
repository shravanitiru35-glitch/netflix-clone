interface Movie {
  id: number;
  title: string;
  image: string;
}

interface Props {
  title: string;
  movies: Movie[];
}

export default function MovieRow({ title, movies }: Props) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold mb-3">{title}</h2>

      <div className="flex gap-3 overflow-x-auto scrollbar-hide">
        {movies.map((movie) => (
          <img
            key={movie.id}
            src={movie.image}
            alt={movie.title}
            className="w-40 h-24 object-cover rounded hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
        ))}
      </div>
    </div>
  );
}