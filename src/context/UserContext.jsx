import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "Imy",
    email: "Imy@email.com",
    country: "morocco",
    lightMode: "light",
  });

  const [search, setSearch] = useState("");

  const [favorites, setFavorites] = useState([]);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        search,
        setSearch,
        favorites,
        setFavorites,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
;

