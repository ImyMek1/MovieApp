import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import ErrorPage from "./Pages/ErrorPage";
import Favorite from "./Pages/Favorite";
import UserInfo from "./Pages/UserInfo";
import MovieDetails from "./Pages/MovieDetails";
import { UserProvider, UserContext } from "./context/UserContext";
import Navbar from "./components/NavBar";
import { useContext } from "react";

function AppContent() {
   const { setSearch } = useContext(UserContext);

return (
   <>
      <Navbar onSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/Favorite" element={<Favorite />} />
        <Route path="/user-info" element={<UserInfo />} />
        <Route path="/*" element={<ErrorPage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;






