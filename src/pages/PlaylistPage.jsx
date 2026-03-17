import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { usePlayer } from "../context/PlayerContext";
import SongCard from "../components/songcard";
import { songs } from "../utils/constants";

const PlaylistPage = () => {
  const { playlistId } = useParams();
  const { setPlaylist, currentSong, likedSongs } = usePlayer();

  let songsToShow = [];

  if (playlistId === "favorites") {
    songsToShow = likedSongs;
  } else {
    songsToShow = songs.filter((song) =>
      song.categories?.includes(playlistId)
    );
  }

  // Update player queue when playlist changes
  useEffect(() => {
    setPlaylist(songsToShow);
  }, [playlistId]);

  return (
    <div className="p-6 pb-32">
      <Link
        to="/"
        className="inline-block mb-4 text-green-500 font-bold hover:underline"
      >
        ← Back to Home
      </Link>

      <h2 className="text-white text-2xl mb-4 capitalize">
        {playlistId.replace("-", " ")}
      </h2>

      {songsToShow.length === 0 && (
        <p className="text-gray-400">No songs in this playlist.</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {songsToShow.map((song) => (
          <SongCard
            key={song.id}
            song={song}
            isActive={currentSong?.id === song.id}
          />
        ))}
      </div>
    </div>
  );
};

export default PlaylistPage;
