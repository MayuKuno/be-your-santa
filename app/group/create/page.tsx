"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function CreateGroupPage() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");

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

            <Button
              onClick={() => {
                alert("Dummy: created!");
                window.location.href = "/group/123";
              }}
            >
              Create
            </Button>
          </div>
        </Card>
      </main>
    </>
  );
}
