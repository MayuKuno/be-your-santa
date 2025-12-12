"use client";

import { useParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Card from "@/components/Card";
import { getGroup } from "@/lib/storage";
import Link from "next/link";

export default function GroupDetail() {
  const { groupId } = useParams();
  const group = getGroup(groupId);
  const router = useRouter();
  if (!group) return <p>Group Not Found</p>;

  return (
    <>
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-10 space-y-6">

        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Group Details</h1>
          <div className="inline-block p-[2px] rounded-lg bg-gradient-to-r
                          from-red-500 via-red-600 to-yellow-400">
            <button
              onClick={() => router.push(`/group/${groupId}/mypage`)}
              className="
                px-5 py-2.5 
                rounded-lg 
                bg-white 
                text-gray-800
                font-semibold
                shadow-sm
                hover:bg-gray-50
                transition-all
                flex items-center gap-2
                whitespace-nowrap
              "
            >
              See Your Match 🎁
            </button>
          </div>






        </div>

        {/* ---- Group Info ---- */}
        <Card>
          <h2 className="text-xl font-semibold mb-4">Group Information</h2>

          <p className="text-gray-700 mb-1">
            <strong>Name:</strong> {group.name}
          </p>

          <p className="text-gray-700 mb-1">
            <strong>Description:</strong> {group.desc || "No description provided"}
          </p>

          <p className="text-gray-700 mb-1">
            <strong>Gift Exchange Date:</strong> {group.date || "Not specified"}
          </p>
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
                  <Link
                    href={`/group/${groupId}/member/${m.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    {m.realName}
                  </Link>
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
