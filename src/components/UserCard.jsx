import { ProjectImages } from "../constants";

function UserCard({ name, country, email }) {
  return (
    <div className="bg-[#1a1a1a] text-white w-[350px] p-6 rounded-2xl shadow-lg border border-gray-700">

      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center text-2xl font-bold">
          <img
            src={ProjectImages.person1}
            alt="Avatar"
            className="w-10 h-10 rounded-full cursor-pointer"
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold">{name}</h2>
          <p className="text-gray-400 text-sm">{email}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between border-b border-gray-700 pb-2">
          <span className="text-gray-400">Country</span>
          <span className="font-medium">{country}</span>
        </div>

        <div className="flex justify-between border-b border-gray-700 pb-2">
          <span className="text-gray-400">Email</span>
          <span className="font-medium">{email}</span>
        </div>
      </div>

      <button className="mt-6 w-full bg-red-600 hover:bg-red-700 transition py-2 rounded-lg font-semibold">
        Edit Profile
      </button>
    </div>
  );
}

export default UserCard;

