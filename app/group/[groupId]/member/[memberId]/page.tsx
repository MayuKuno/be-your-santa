"use client";

import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Card from "@/components/Card";
import { getGroup } from "@/lib/storage";

export default function MemberProfilePage() {
  const { groupId, memberId } = useParams();
  const group = getGroup(groupId);

  if (!group) {
    return <p>Group not found.</p>;
  }

  const member = group.members.find((m) => m.id === memberId);

  if (!member) {
    return <p>Member profile not found.</p>;
  }

  return (
    <>
      <Header title={`Profile: ${member.realName}`} />
      <main className="max-w-2xl mx-auto px-4 py-10 space-y-4">
        <Card>
          <h2 className="text-xl font-semibold mb-4">{member.realName}</h2>
          <p><strong>Likes:</strong> {member.likes}</p>
          <p><strong>Dislikes:</strong> {member.dislikes}</p>
          <p><strong>Notes:</strong> {member.notes}</p>
        </Card>
      </main>
    </>
  );
}
