// src/components/QueueDrawer.jsx
import React from "react";
import { usePlayer } from "../context/PlayerContext";

const QueueDrawer = ({ onClose }) => {
  const { queue, removeFromQueue, playSong } = usePlayer();

  return (
    <div className="fixed right-0 bottom-0 top-0 w-80 bg-gray-800 p-4 z-50">
      <div className="flex justify-between mb-4">
        <h3 className="text-white font-semibold">Up Next</h3>
        <button onClick={onClose}>✖</button>
      </div>

      {queue.length === 0 && (
        <p className="text-gray-400">Queue is empty</p>
      )}

      {queue.map((song, i) => (
        <div
          key={i}
          className="flex justify-between items-center mb-3"
        >
          <div
            className="cursor-pointer"
            onClick={() => playSong(song)}
          >
            <p className="text-white text-sm">{song.title}</p>
            <p className="text-gray-400 text-xs">{song.artist}</p>
          </div>
          <button onClick={() => removeFromQueue(i)}>✖</button>
        </div>
      ))}
    </div>
  );
};

export default QueueDrawer;
