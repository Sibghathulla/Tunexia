import React, { useContext } from "react";
import { usePlayer } from "../context/PlayerContext";
import { AuthContext } from "../context/AuthContext";

const SongCard = ({ song, isActive }) => {
  const { playSong, likedSongs, toggleLike } = usePlayer();
  const { user } = useContext(AuthContext);

  const liked = likedSongs.some((s) => s.id === song.id);

  const handlePlay = () => {
    if (!user) {
      alert("Please login first to play music 🎧");
      return;
    }
    playSong(song);
  };

  return (
    <div
      onClick={handlePlay}
      className={`flex items-center justify-between p-4 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer mb-3 ${
        isActive ? "border-2 border-green-500" : ""
      }`}
    >
      <div className="flex items-center gap-4">
        <img
          src={song.image || "/images/default.jpg"}
          onError={(e) => (e.currentTarget.src = "/images/default.jpg")}
          alt={song.title}
          className="w-14 h-14 rounded object-cover"
        />
        <div>
          <p className="text-white font-semibold">{song.title}</p>
          <p className="text-gray-400 text-sm">{song.artist}</p>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          if (!user) {
            alert("Login to like songs ❤️");
            return;
          }
          toggleLike(song);
        }}
        className="text-2xl"
      >
        {liked ? "💚" : "🤍"}
      </button>
    </div>
  );
};

export default SongCard;
