import MovieCard from "./MovieCard";

function MovieSection({ title, movies }) {
  return (
    <div className="mb-10">
      <h2 className="text-xl text-white font-bold mb-4">{title}</h2>

      <div className="flex gap-4 overflow-x-auto">
        {movies.map((movie) => (
          <MovieCard key={movie.id} {...movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieSection;
