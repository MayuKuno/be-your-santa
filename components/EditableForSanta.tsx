"use client";

import { useState, useEffect } from "react";
import { getMember, saveGroups, loadGroups } from "@/lib/storage";

export default function EditableForSanta({ groupId, myId }) {
  const [likes, setLikes] = useState("");
  const [dislikes, setDislikes] = useState("");
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const m = getMember(groupId, myId);
    if (m) {
      setLikes(m.likes || "");
      setDislikes(m.dislikes || "");
      setNotes(m.notes || "");
    }
  }, [groupId, myId]);

  const handleSave = () => {
    const groups = loadGroups();
    const g = groups[groupId];
    if (!g) return;

    const member = g.members.find((m) => m.id === myId);
    if (member) {
      member.likes = likes;
      member.dislikes = dislikes;
      member.notes = notes;
    }

    saveGroups(groups);

    setSaved(true);
    setTimeout(() => setSaved(false), 1200);
  };

  return (
    <div className="mt-2 p-3 border rounded-lg bg-gray-50 space-y-3">
      <h3 className="font-semibold text-lg">Tell Your Santa About You 🎄</h3>

      <div>
        <label className="font-medium text-sm">Likes</label>
        <textarea
          className="w-full border px-2 py-1 rounded mt-1"
          value={likes}
          onChange={(e) => setLikes(e.target.value)}
        />
      </div>

      <div>
        <label className="font-medium text-sm">Dislikes</label>
        <textarea
          className="w-full border px-2 py-1 rounded mt-1"
          value={dislikes}
          onChange={(e) => setDislikes(e.target.value)}
        />
      </div>

      <div>
        <label className="font-medium text-sm">Other Notes</label>
        <textarea
          className="w-full border px-2 py-1 rounded mt-1"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <button
        onClick={handleSave}
        className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
      >
        Save for Your Santa 🎁
      </button>

      {saved && (
        <p className="text-green-600 text-sm text-center font-medium">
          Saved! 🎄
        </p>
      )}
    </div>
  );
}
