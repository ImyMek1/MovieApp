import MovieSection from "../Components/MovieSection";
import { DataJson } from "../constants"; 
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Home() {
   const { search } = useContext(UserContext);

  const filterMovies = (movies) =>
    movies.filter((m) =>
      m.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="bg-black min-h-screen">

      <div className="p-6">
        <MovieSection
          title="Coming Soon"
          movies={filterMovies(DataJson.MoviesData.comingSoon)}
        />
        <MovieSection
          title="Trending Movies"
          movies={filterMovies(DataJson.MoviesData.trending)}
        />
      </div>
    </div>
  );
}

export default Home;
