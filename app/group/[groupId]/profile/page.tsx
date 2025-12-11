"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Card from "@/components/Card";
import { saveProfile, getProfile } from "@/lib/storage";

export default function ProfileEdit() {
  const { id: groupId } = useParams<{ id: string }>();
  const currentUser =
    typeof window !== "undefined"
      ? localStorage.getItem("bys-current-user") ?? ""
      : "";

  const [profile, setProfile] = useState({
    likes: "",
    hobbies: "",
    want: "",
    dislike: "",
    memo: "",
  });

  useEffect(() => {
    if (!groupId || !currentUser) return;

    const existing = getProfile(groupId, currentUser);
    if (existing) setProfile(existing);
  }, [groupId, currentUser]);

  function save() {
    saveProfile(groupId, currentUser, profile);
    alert("Your profile has been saved!");
  }

  const fields = [
    { key: "likes", label: "Likes" },
    { key: "hobbies", label: "Hobbies" },
    { key: "want", label: "Wishlist" },
    { key: "dislike", label: "Dislikes" },
    { key: "memo", label: "Notes" },
  ];

  return (
    <>
      <Header title="Your Profile" />
      <main className="max-w-2xl mx-auto px-4 py-10 space-y-4">
        <Card>
          {fields.map((f) => (
            <div key={f.key} className="mb-4">
              <label className="block font-semibold mb-1">{f.label}</label>
              <textarea
                className="border p-2 w-full rounded"
                value={(profile as any)[f.key]}
                onChange={(e) =>
                  setProfile({ ...profile, [f.key]: e.target.value })
                }
              />
            </div>
          ))}

          <button
            onClick={save}
            className="bg-pink-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </Card>
      </main>
    </>
  );
}
