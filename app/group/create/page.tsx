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

  const handleCreate = () => {
    const id = createGroup(name, desc, date);
    console.log("Created Group ID:", id);
    console.log("localStorage:", localStorage.getItem("bys-groups"));
    router.push(`/group/${id}/admin`);
  };

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <Card>
          <h2 className="text-xl font-semibold mb-6">Create a Group</h2>

          <div className="space-y-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Group name"
              className="w-full border px-3 py-2 rounded-md"
            />

            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Description"
              className="w-full border px-3 py-2 rounded-md"
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />

            <Button onClick={handleCreate}>Create</Button>
          </div>
        </Card>
      </main>
    </>
  );
}
