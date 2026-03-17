import React, { createContext, useContext, useState } from "react";

const PlayerContext = createContext();
export const usePlayer = () => useContext(PlayerContext);

export const PlayerProvider = ({ children }) => {
  const [playlist, setPlaylist] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [likedSongs, setLikedSongs] = useState([]);

  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState("off"); // off | one | all

  const playSong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const pauseSong = () => setIsPlaying(false);

  const getCurrentIndex = () =>
    playlist.findIndex((s) => s.id === currentSong?.id);

  const playNext = () => {
    if (!currentSong || playlist.length === 0) return;

    if (repeat === "one") {
      setIsPlaying(true);
      return;
    }

    if (shuffle) {
      const random = Math.floor(Math.random() * playlist.length);
      setCurrentSong(playlist[random]);
      setIsPlaying(true);
      return;
    }

    const index = getCurrentIndex();
    const nextIndex =
      index + 1 >= playlist.length
        ? repeat === "all"
          ? 0
          : index
        : index + 1;

    setCurrentSong(playlist[nextIndex]);
    setIsPlaying(true);
  };

  const playPrev = () => {
    if (!currentSong || playlist.length === 0) return;

    const index = getCurrentIndex();
    const prevIndex = index - 1 < 0 ? playlist.length - 1 : index - 1;

    setCurrentSong(playlist[prevIndex]);
    setIsPlaying(true);
  };

  const toggleLike = (song) => {
    setLikedSongs((prev) =>
      prev.some((s) => s.id === song.id)
        ? prev.filter((s) => s.id !== song.id)
        : [...prev, song]
    );
  };

  return (
    <PlayerContext.Provider
      value={{
        playlist,
        setPlaylist,
        currentSong,
        isPlaying,
        setIsPlaying,
        playSong,
        pauseSong,
        playNext,
        playPrev,
        likedSongs,
        toggleLike,
        shuffle,
        setShuffle,
        repeat,
        setRepeat,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};
