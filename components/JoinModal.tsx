"use client";
import { useState } from "react";

export default function JoinModal({ onClose, onSubmit }) {
  const [name, setName] = useState("");
  const [likes, setLikes] = useState("");
  const [dislikes, setDislikes] = useState("");

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-lg shadow-lg p-6">
        <h2 className="text-lg font-bold mb-4">Join as Participant</h2>

        <label className="block mb-1 font-medium">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-3"
        />

        <label className="block mb-1 font-medium">Things you like</label>
        <textarea
          value={likes}
          onChange={(e) => setLikes(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-3"
        />

        <label className="block mb-1 font-medium">Things you dislike</label>
        <textarea
          value={dislikes}
          onChange={(e) => setDislikes(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-3"
        />

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>

          <button
            onClick={() => onSubmit({ name, likes, dislikes })}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Join
          </button>
        </div>
      </div>
    </div>
  );
}
