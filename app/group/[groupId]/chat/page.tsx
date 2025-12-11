"use client";
export const dynamic = "force-dynamic";
import { useState } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

export default function ChatPage() {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([
    { from: "them", text: "Hi! Nice to meet you 🎄" },
  ]);

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Chat</h2>

          <div className="h-64 overflow-y-auto mb-4 space-y-3 border p-3 rounded-md bg-gray-50">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-md text-sm ${
                  m.from === "me"
                    ? "bg-black text-white ml-auto w-fit"
                    : "bg-white border w-fit"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMessages([...messages, { from: "me", text: msg }]);
              setMsg("");
            }}
            className="flex gap-2"
          >
            <input
              className="border rounded-md px-3 py-2 flex-1"
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Type..."
            />
            <button className="bg-black text-white px-4 rounded-md">Send</button>
          </form>
        </Card>
      </main>
    </>
  );
}
