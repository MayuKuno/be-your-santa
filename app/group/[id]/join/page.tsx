"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function JoinPage() {
  const [name, setName] = useState("");

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Join Group</h2>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your display name"
            className="w-full border px-3 py-2 rounded-md mb-4"
          />

          <Button
            onClick={() => {
              alert("Joined!");
              window.location.href = "/group/123";
            }}
          >
            Join
          </Button>
        </Card>
      </main>
    </>
  );
}
