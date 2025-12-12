"use client";

import { useParams, useRouter } from "next/navigation";
import { getGroup, addMember } from "@/lib/storage";
import Header from "@/components/Header";
import Card from "@/components/Card";
import { useState } from "react";

export default function JoinPage() {
  const { groupId } = useParams();
  const router = useRouter();

  const group = getGroup(groupId);
  const [realName, setRealName] = useState("");
  const [likes, setLikes] = useState("");
  const [dislikes, setDislikes] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  if (!group) {
    return (
      <>
        <Header />
        <main className="max-w-2xl mx-auto px-4 py-10">
          <Card>Group not found.</Card>
        </main>
      </>
    );
  }

  const handleJoin = () => {
    if (!realName.trim()) {
      setError("Name is required.");
      return;
    }

    const memberId = addMember(groupId, {
      realName,
      likes,
      dislikes,
      notes,
    });

    localStorage.setItem("bys-current-member", memberId);

    router.push(`/group/${groupId}`);
  };

  const nameInputClasses = `
    w-full border px-3 py-2 rounded mb-3 
    ${error ? "border-red-500" : "border-gray-300"}
  `;

  return (
    <>
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-10 space-y-6">

        {/* ---------------------------
            Group Information
        ---------------------------- */}
        <Card>
          <h2 className="text-xl font-semibold mb-3">Group Information</h2>

          <p className="text-gray-700 mb-1">
            <strong>Name:</strong> {group.name}
          </p>

          <p className="text-gray-700 mb-1">
            <strong>Description:</strong>{" "}
            {group.desc || "No description provided"}
          </p>

          <p className="text-gray-700 mb-1">
            <strong>Gift Exchange Date:</strong>{" "}
            {group.date || "Not specified"}
          </p>
        </Card>

        {/* ---------------------------
            Group Rules
        ---------------------------- */}
        {group.rules && (
          <Card>
            <h3 className="font-semibold text-lg mb-2">Group Rules</h3>
            <p><strong>Budget:</strong> {group.rules.budget || "—"}</p>
            <p><strong>Prohibited:</strong> {group.rules.prohibited || "—"}</p>
            <p><strong>Exchange Style:</strong> {group.rules.style || "—"}</p>
            <p><strong>Notes:</strong> {group.rules.notes || "—"}</p>
          </Card>
        )}

        {/* ---------------------------
            Join Form
        ---------------------------- */}
        <Card>
          <h2 className="text-xl font-semibold mb-4">Join This Group</h2>

          <label className="block mb-2 font-medium">Your Name *</label>
          <input
            value={realName}
            onChange={(e) => {
              setRealName(e.target.value);
              if (error) setError("");
            }}
            className={nameInputClasses}
            placeholder="Enter your name"
          />
          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

          <label className="block mb-2 font-medium">Things You Like</label>
          <textarea
            value={likes}
            onChange={(e) => setLikes(e.target.value)}
            className="w-full border px-3 py-2 rounded mb-3"
            placeholder="Coffee, candles, cozy items..."
          />

          <label className="block mb-2 font-medium">Things You Dislike</label>
          <textarea
            value={dislikes}
            onChange={(e) => setDislikes(e.target.value)}
            className="w-full border px-3 py-2 rounded mb-3"
            placeholder="Spicy food, scented products..."
          />

          <label className="block mb-2 font-medium">Additional Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border px-3 py-2 rounded mb-3"
            placeholder="Allergies, gift preferences, anything else!"
          />

          <button
            onClick={handleJoin}
            className="w-full mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Join
          </button>
        </Card>
      </main>
    </>
  );
}
