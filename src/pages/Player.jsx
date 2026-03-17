import React, { useEffect, useRef, useState } from "react";

const Player = ({ song }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (song && audioRef.current) {
      audioRef.current.src = `/songs/${song.title}.mp3`;
      audioRef.current.play();
      setIsPlaying(true);
    }
  }, [song]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="h-24 bg-black/80 backdrop-blur flex items-center justify-between px-8 border-t border-gray-800">
      <div>
        {song ? (
          <strong className="text-white">🎧 Now Playing: {song.title} - {song.artist}</strong>
        ) : (
          <strong className="text-gray-400">🎧 Select a song to play</strong>
        )}
      </div>
      <div className="flex gap-4">
        <button
          onClick={togglePlay}
          className="bg-green-500 text-black p-2 rounded-full transition-transform hover:scale-110"
        >
          {isPlaying ? "⏸" : "▶️"}
        </button>
      </div>
      <audio ref={audioRef} />
    </div>
  );
};

export default Player;
