import { Link } from "react-router-dom";
import { ProjectImages } from "../constants";

function MovieCard({ id, title, image, rating }) {
  return (
    <Link to={`/movie/${id}`}>
      <div className="w-[150px] text-white">
        <img
          src={ProjectImages[image]}
          alt={title}
          className="h-[220px] w-full object-cover rounded-xl"
        />
        <h3 className="mt-2 font-semibold">{title}</h3>
        <p className="text-sm text-gray-400">{rating}</p>
      </div>
    </Link>
  );
}

export default MovieCard;
