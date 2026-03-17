import React, { useEffect, useRef, useState } from "react";
import { usePlayer } from "../context/PlayerContext";

const Player = () => {
  const {
    currentSong,
    isPlaying,
    playNext,
    playPrev,
    pauseSong,
    setIsPlaying,
  } = usePlayer();

  const audioRef = useRef(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  /* ---------- Utils ---------- */
  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  /* ---------- Play / Pause sync ---------- */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    if (isPlaying) audio.play();
    else audio.pause();
  }, [isPlaying, currentSong]);

  /* ---------- Audio events ---------- */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => setDuration(audio.duration || 0);
    const onTime = () => setCurrentTime(audio.currentTime);
    const onEnd = () => {
      if (repeat) {
        audio.currentTime = 0;
        audio.play();
      } else {
        playNext();
      }
    };

    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnd);

    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnd);
    };
  }, [playNext, repeat]);

  /* ---------- Keyboard shortcut (Space) ---------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setIsPlaying]);

  /* ---------- Handlers ---------- */
  const seek = (e) => {
    audioRef.current.currentTime = e.target.value;
    setCurrentTime(e.target.value);
  };

  const changeVolume = (e) => {
    const v = e.target.value;
    setVolume(v);
    audioRef.current.volume = v;
  };

  if (!currentSong) {
    return (
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-gray-900 text-gray-400 flex items-center px-6 border-t border-gray-700">
        Select a song to play
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 px-4 py-3 z-50">
      {/* -------- Song Info -------- */}
      <div className="leading-tight mb-2">
        <p className="text-white text-lg font-semibold">
          {currentSong.title}
        </p>
        <p className="text-gray-400 text-sm -mt-1">
          {currentSong.artist}
        </p>
      </div>

      {/* -------- Controls -------- */}
      <div className="flex items-center gap-4">
        {/* Shuffle */}
        <button
          onClick={() => setShuffle(!shuffle)}
          className={`text-2xl md:text-3xl ${
            shuffle ? "text-green-500" : "text-white"
          }`}
        >
          🔀
        </button>

        {/* Prev */}
        <button
          onClick={playPrev}
          className="text-white text-3xl md:text-4xl"
        >
          ⏮️
        </button>

        {/* Play / Pause */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="text-white text-4xl md:text-5xl"
        >
          {isPlaying ? "⏸️" : "▶️"}
        </button>

        {/* Next */}
        <button
          onClick={playNext}
          className="text-white text-3xl md:text-4xl"
        >
          ⏭️
        </button>

        {/* Repeat */}
        <button
          onClick={() => setRepeat(!repeat)}
          className={`text-2xl md:text-3xl ${
            repeat ? "text-green-500" : "text-white"
          }`}
        >
          🔁
        </button>

        {/* Time */}
        <span className="text-gray-400 text-sm font-mono w-16 text-right">
          {formatTime(currentTime)}
        </span>

        {/* Timeline */}
        <input
          type="range"
          min="0"
          max={duration || 0}
          step="0.01"
          value={currentTime}
          onChange={seek}
          className="player-range flex-grow"
        />

        <span className="text-gray-400 text-sm font-mono w-16">
          {formatTime(duration)}
        </span>

        {/* Volume */}
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={changeVolume}
          className="w-24 player-volume"
        />
      </div>

      <audio
        ref={audioRef}
        src={currentSong.audio}
        preload="metadata"
      />
    </div>
  );
};

export default Player;
