import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import UserCard from "../components/UserCard";

function UserInfo() {
  const { user } = useContext(UserContext);

  return (
    <div className="p-6">

      <UserCard 
        name={user.name}
        email={user.email}
        country={user.country}
      />
    </div>
  );
}

export default UserInfo;

