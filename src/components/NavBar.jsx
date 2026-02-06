import { Link } from "react-router-dom";
import { useState } from "react";
import Avatar from "./Avatar";

function Navbar({ onSearch }) {
  const [value, setValue] = useState("");

  const handleSearch = (e) => {
    const text = e.target.value;
    setValue(text);
    onSearch(text);
  };

  return (
    <div className="w-full bg-[#111] text-white flex items-center justify-between px-8 py-4">
    
      <h1 className="text-red-500 text-3xl font-bold">MovieApp</h1>

      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-red-500">
          Movies
        </Link>
        <Link to="/Favorite" className="hover:text-red-500">
          My Favorites
        </Link>
        <Link to="/user-info" className="hover:text-red-500">
          User Info
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search movie..."
          value={value}
          onChange={handleSearch}
          className="bg-[#222] px-4 py-2 rounded-md outline-none"
        />
        <div className="w-[220px]">
          <Avatar />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
