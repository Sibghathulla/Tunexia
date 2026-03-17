import React, { useEffect } from "react";
import SongCard from "../components/songcard";
import Sidebar from "../components/Sidebar";
import { songs } from "../utils/constants";
import { usePlayer } from "../context/PlayerContext";

const Home = () => {
  const { setPlaylist, currentSong } = usePlayer();

  useEffect(() => {
    setPlaylist(songs); // Home = all songs
  }, [setPlaylist]);

  return (
    <div className="flex p-6 pb-32">
      <Sidebar />

      <div className="flex-1 ml-6">
        <h2 className="text-white text-2xl mb-4">All Songs</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {songs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              isActive={currentSong?.id === song.id}
              className="w-80 h-36"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
