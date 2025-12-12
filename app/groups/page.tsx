"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { getAllGroups } from "@/lib/storage";

export default function MyGroupsPage() {
  const [myId, setMyId] = useState<string | null>(null);

  useEffect(() => {
    setMyId(localStorage.getItem("bys-current-member"));
  }, []);

  if (!myId) {
    return <p className="p-4 text-center">Your member ID was not found.</p>;
  }

  const groups = getAllGroups();
  const myGroups = groups.filter((g) =>
    g.members.some((m) => m.id === myId)
  );

  return (
    <>
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-10 space-y-6">
        <h1 className="text-2xl font-bold mb-4">Your Groups</h1>

        {myGroups.length === 0 ? (
          <p className="text-gray-600">You are not a member of any group yet.</p>
        ) : (
          <ul className="space-y-4">
            {myGroups.map((group) => (
              <li key={group.id} className="border p-4 rounded-md bg-white shadow-sm">
                <h2 className="text-lg font-semibold">{group.name}</h2>

                <div className="mt-3 flex gap-4 text-sm">
                  <Link
                    href={`/group/${group.id}`}
                    className="text-blue-600 underline"
                  >
                    View Group Details
                  </Link>

                  <Link
                    href={`/group/${group.id}/mypage`}
                    className="text-blue-600 underline"
                  >
                    Go to My Page
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
