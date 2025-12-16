"use client";

import { useState, useEffect, useRef } from "react";

type Message = {
  id: string;
  text: string;
  mine: boolean;
  createdAt: Date;
};

export default function ChatWindow({
  theme = "give",
  otherName = "Your Match"
}) {

  const [messages, setMessages] = useState<Message[]>([]);

  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      text: input,
      mine: true,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, newMessage]);

    setInput("");
  };
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  return (
    <div className="flex flex-col h-full border rounded-xl bg-white shadow-lg overflow-hidden">

      <div className="p-3 border-b bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold">
        {theme === "give"
          ? `Chat with ${otherName}`
          : "Chat with Your Secret Santa"}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.mine ? "justify-end" : "justify-start"}`}
          >
            <div className="max-w-[75%]">
              <div
                className={`
                  px-4 py-2 rounded-xl shadow
                  ${
                    msg.mine
                      ? theme === "give"
                        ? "bg-red-500 text-white"
                        : "bg-blue-500 text-white"
                      : "bg-white border border-gray-300 text-gray-800"
                  }
                `}
              >
                {msg.text}
              </div>

              <div
                className={`
                  mt-1 text-xs text-gray-400
                  ${msg.mine ? "text-right" : "text-left"}
                `}
              >
                {msg.createdAt && formatTime(msg.createdAt)}
              </div>
            </div>
          </div>
        ))}

        <div ref={bottomRef} />
      </div>

      <div className="p-3 border-t bg-white flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder={
            theme === "give"
              ? `Ask ${otherName} something to help pick the perfect gift… 🎁`
              : "Send a message to your Santa… 🎅"
          }
          className="flex-1 border px-3 py-2 rounded-lg shadow-sm focus:outline-none"
        />

        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition shadow"
        >
          Send
        </button>
      </div>
    </div>
  );
}
