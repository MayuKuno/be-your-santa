"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { createGroup } from "@/lib/storage";
import { useRouter } from "next/navigation";

export default function CreateGroupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const handleCreate = () => {
    if (!name.trim()) {
      setErrorMessage("Group name is required.");
      return;
    }

    setErrorMessage("");

    const id = createGroup(name, desc, date);
    router.push(`/group/${id}/admin`);
  };

  const nameInputClass =
    "w-full border px-3 py-2 rounded-md transition " +
    (errorMessage ? "border-red-500" : "border-gray-300");

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <Card>
          <h2 className="text-xl font-semibold mb-6">Create a Group</h2>

          <div className="space-y-4">

            {/* Group Name */}
            <div>
              <label className="block text-sm mb-1 font-medium">
                Group Name *
              </label>

              <input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorMessage) setErrorMessage("");
                }}
                placeholder="e.g. Company Secret Santa 2024"
                className={nameInputClass}   // ← ここで赤くなる
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm mb-1 font-medium">
                Description (optional)
              </label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full border px-3 py-2 rounded-md"
              />
            </div>

            {/* Gift Exchange Date */}
            <div>
              <label className="block text-sm mb-1 font-medium">
                Gift Exchange Date 🎁
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border px-3 py-2 rounded-md"
              />
            </div>

            {/* Error message */}
            {errorMessage && (
              <p className="text-red-600 text-sm">{errorMessage}</p>
            )}

            <Button onClick={handleCreate}>Create</Button>
          </div>
        </Card>
      </main>
    </>
  );
}
