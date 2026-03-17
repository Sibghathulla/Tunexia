import React from "react";
import { Link } from "react-router-dom";
import { usePlayer } from "../context/PlayerContext";

const Sidebar = () => {
  const { currentSong } = usePlayer();

  return (
    <div className="w-80 h-full flex flex-col bg-gradient-to-b from-[#0f172a] to-[#020617] border-r border-gray-800 p-6">
      {/* TOP */}
      <div className="mb-8">
        <h3 className="text-green-500 font-semibold text-3xl mb-6">Playlists</h3>  {/* Larger heading */}
        <div className="flex flex-col gap-6 text-white text-lg"> {/* Increased text size and spacing */}
          <Link to="/playlist/favorites" className="hover:text-green-500 transition">Favorites</Link>
          <Link to="/playlist/chill" className="hover:text-green-500 transition">Chill Vibes</Link>
          <Link to="/playlist/workout" className="hover:text-green-500 transition">Workout</Link>
          <Link to="/playlist/top" className="hover:text-green-500 transition">Top Hits</Link>
        </div>
      </div>

      {/* PUSH TO BOTTOM */}
      <div className="flex-grow" />

      {/* NOW PLAYING IMAGE */}
      {currentSong && (
        <div className="p-4 flex justify-center mt-8">
          {/* Increased image size */}
          <img
            src={currentSong.image}
            alt={currentSong.title}
            className="w-48 h-48 rounded-xl object-cover shadow-lg"
          />
        </div>
      )}
    </div>
  );
};

export default Sidebar;
