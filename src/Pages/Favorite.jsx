import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { ProjectImages } from "../constants";
import { Link } from "react-router-dom";

function Favorite() {
  const { favorites } = useContext(UserContext);

  return (
    <div className="p-10 bg-black min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-8">My Favorites</h1>

      <div className="flex gap-6 flex-wrap">
        {favorites.length === 0 ? (
          <p>No favorites yet</p>
        ) : (
          favorites.map((movie) => (
            <Link key={movie.id} to={`/movie/${movie.id}`}>
              <div className="w-[160px] cursor-pointer">
                <img
                  src={ProjectImages[movie.image]}
                  alt={movie.title}
                  className="h-[230px] w-full object-cover rounded-xl"
                />
                <h3 className="mt-2 font-semibold">{movie.title}</h3>
                <p className="text-sm text-gray-400">{movie.rating}</p>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default Favorite;

