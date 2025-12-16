"use client";

import ChatWindow from "@/components/ChatWindow";
import Header from "@/components/Header";
import { getAssignment, getMember, getGroup } from "@/lib/storage";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ChatGivePage() {
  const { groupId } = useParams();
  const group = getGroup(groupId);

  const [myId, setMyId] = useState(null);

  useEffect(() => {
    setMyId(localStorage.getItem("bys-current-member"));
  }, []);

  if (!myId || !group) return null;

  const receiverId = getAssignment(groupId, myId);
  const receiver = receiverId ? getMember(groupId, receiverId) : null;

  return (
    <>
      <Header title="Chat With Your Recipient 🎁" />

      <main className="max-w-xl mx-auto mt-6 px-4">
        <div className="mb-4 p-3">
          Ask {receiver?.realName} what they are wising for! Don't tell them who you are 🤫
        </div>
        <div className="h-[75vh]">
          <ChatWindow
            theme="give"
            otherName={receiver?.realName}
          />
        </div>
      </main>
    </>
  );
}
