"use client";

import { useParams } from "next/navigation";
import { getAssignment, getMember } from "@/lib/storage";
import Header from "@/components/Header";
import Card from "@/components/Card";
import { useEffect, useState } from "react";

export default function MyAssignmentPage() {
  const { groupId } = useParams();

  const [myId, setMyId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setMyId(localStorage.getItem("bys-current-member"));
    }
  }, []);

  if (!myId) return <p>Your participant record was not found.</p>;

  const receiverId = getAssignment(groupId, myId);
  if (!receiverId) return <p>Matching has not been completed yet.</p>;

  const receiver = getMember(groupId, receiverId);
  if (!receiver) return <p>The assigned member could not be found.</p>;

  return (
    <>
      <Header title="Your Assigned Match" />
      <main className="max-w-xl mx-auto px-4 py-10">
        <Card>
          <h2 className="text-xl font-bold mb-4">Your Gift Recipient 🎁</h2>

          <p>
            <strong>Name:</strong> {receiver.realName}
          </p>
          <p>
            <strong>Likes:</strong> {receiver.likes}
          </p>
          <p>
            <strong>Dislikes:</strong> {receiver.dislikes}
          </p>
          <p>
            <strong>Notes:</strong> {receiver.notes}
          </p>
        </Card>
      </main>
    </>
  );
}
