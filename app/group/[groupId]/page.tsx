"use client";

import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Card from "@/components/Card";
import { getGroup } from "@/lib/storage";

export default function GroupDetail() {
  const { groupId } = useParams();
  const group = getGroup(groupId);
  if (!group) return <p>Group Not Found</p>;
  return (
    <>
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-10 space-y-6">
        <h1 className="text-2xl font-bold mb-4">Group Details</h1>

        {/* ---- Group Info ---- */}
        <Card>
          <p className="text-gray-500 text-sm mb-2">Group Name</p>
          <h2 className="text-xl font-semibold">{group.name}</h2>
        </Card>

        {/* ---- Member List ---- */}
        <Card>
          <h3 className="text-lg font-semibold mb-3">Members</h3>

          {group.members.length === 0 ? (
            <p className="text-gray-500">No members have joined yet</p>
          ) : (
            <ul className="space-y-1">
              {group.members.map((m) => (
                <li key={m.id}>
                  <a
                    href={`/group/${groupId}/member/${m.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    {m.realName}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* ---- Group Rules ---- */}
        <Card>
          <h3 className="text-lg font-semibold mb-3">Group Rules</h3>

          <p className="text-gray-700">
            Budget:
            <span className="font-medium">
              {group.rules?.budget || "Not specified"}
            </span>
          </p>

          <p className="text-gray-700">
            Restrictions:
            <span className="font-medium">
              {group.rules?.prohibited || "Not specified"}
            </span>
          </p>

          <p className="text-gray-700">
            Exchange Method:
            <span className="font-medium">
              {group.rules?.style || "Not specified"}
            </span>
          </p>

          <p className="text-gray-700">
            Notes:
            <span className="font-medium">
              {group.rules?.notes || "Not specified"}
            </span>
          </p>
        </Card>


      </main>
    </>
  );
}
