"use client";

import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Card from "@/components/Card";
import { getAssignment, getMember } from "@/lib/storage";

export default function MatchPage() {
  const { groupId } = useParams<{ groupId: string }>();

  // Identify current user
  const myId =
    typeof window !== "undefined"
      ? localStorage.getItem("bys-current-member") ?? ""
      : "";

  if (!myId) {
    return <p>No participant information found.</p>;
  }

  // Get the receiver assigned to me
  const receiverId = getAssignment(groupId, myId);

  if (!receiverId) {
    return <p>Matching has not been completed yet.</p>;
  }

  const receiver = getMember(groupId, receiverId);

  if (!receiver) {
    return <p>The assigned member could not be found.</p>;
  }

  return (
    <>
      <Header title="Your Match" />

      <main className="max-w-2xl mx-auto px-4 py-10 space-y-4">
        <Card>
          <h2 className="text-xl font-semibold mb-4">
            🎁 You will give a gift to <span className="font-bold">{receiver.realName}</span>!
          </h2>

          <a
            href={`/group/${groupId}/member/${receiverId}`}
            className="inline-block bg-pink-600 text-white px-4 py-2 rounded"
          >
            View Their Profile
          </a>
        </Card>
      </main>
    </>
  );
}
