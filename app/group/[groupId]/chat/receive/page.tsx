"use client";

import { useParams } from "next/navigation";
import Header from "@/components/Header";
import ChatWindow from "@/components/ChatWindow";

export default function ReceiveChatPage() {
  const { groupId } = useParams();

  return (
    <>
      <Header title="Chat with Your Secret Santa" />

      <main className="max-w-xl mx-auto px-4 py-6">
        <div className="mb-4 p-3">
          Let your santa know what you are wising for!
        </div>
        <div className="h-[75vh]">
          <ChatWindow
            theme="receive"
            otherName="Your Secret Santa"
          />
        </div>
      </main>
    </>
  );
}
