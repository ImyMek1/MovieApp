import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { ProjectImages } from "../constants";
import { Link } from "react-router-dom";

function Avatar() {
  const { user, setUser } = useContext(UserContext);

  const updateMode = () => {
    const newUser = { ...user };
    newUser.lightMode = newUser.lightMode === "light" ? "dark" : "light";
    setUser(newUser);
  };

  return (
    <div className="w-full flex items-center justify-between p-2">
      <div className="flex gap-2 items-center">
        <h1 className="font-bold">{user.name}</h1>

        <Link to="/user-info">
          <img
            src={ProjectImages.person1}
            alt="Avatar"
            className="w-10 h-10 rounded-full cursor-pointer"
          />
        </Link>
      </div>

      <button
        className="bg-amber-500 rounded-md p-2 h-fit"
        onClick={updateMode}
      >
        {user.lightMode}
      </button>
    </div>
  );
}

export default Avatar;
