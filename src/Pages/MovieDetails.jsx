import { useParams } from "react-router-dom";
import { useContext } from "react";
import { DataJson, ProjectImages, ProjectIcons } from "../constants";
import { UserContext } from "../context/UserContext";

function MovieDetails() {
  const { id } = useParams();
  const { favorites, setFavorites } = useContext(UserContext);

  const HeartIcon = ProjectIcons.heart;

  const allMovies = [
    ...DataJson.MoviesData.comingSoon,
    ...DataJson.MoviesData.trending,
  ];

  const movie = allMovies.find((m) => m.id === Number(id));

  if (!movie) {
    return <h1 className="text-white">Movie not found</h1>;
  }

  const isFav = favorites.find((m) => m.id === movie.id);

  const toggleFav = () => {
    if (isFav) {
      setFavorites(favorites.filter((m) => m.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10 flex gap-10 relative">
      <img
        src={ProjectImages[movie.image]}
        alt={movie.title}
        className="w-[280px] rounded-xl"
      />

      <div>
        <div className="flex items-center gap-4 mb-3">
          <h1 className="text-4xl font-bold">{movie.title}</h1>

          <HeartIcon
            onClick={toggleFav}
            className={`text-3xl cursor-pointer transition ${
              isFav ? "text-red-600" : "text-white"
            }`}
          />
        </div>

        <p className="text-gray-400 mb-4">{movie.rating}</p>
        <p className="max-w-xl mb-6">{movie.description}</p>

        <button className="bg-red-600 px-6 py-3 rounded-lg">
          Play
        </button>
      </div>
    </div>
  );
}

export default MovieDetails;
