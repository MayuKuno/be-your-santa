"use client";

import { useParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Card from "@/components/Card";
import {
  getGroup,
  runMatching,
  updateGroupRules,
  addMember,
} from "@/lib/storage";
import { useState, useEffect } from "react";

export default function AdminPage() {
  const { groupId } = useParams();
  const router = useRouter();

  const group = getGroup(groupId);

  if (!group) return <p>Group not found</p>;

  const [copied, setCopied] = useState(false);

  // Owner join form
  const [ownerName, setOwnerName] = useState("");
  const [ownerLikes, setOwnerLikes] = useState("");
  const [ownerDislikes, setOwnerDislikes] = useState("");

  const [resultVisible, setResultVisible] = useState(false);

  // Editable group rules  
  const [tempRules, setTempRules] = useState({
    budget: "",
    prohibited: "",
    style: "",
    notes: ""
  });

  useEffect(() => {
    if (group?.rules) {
      setTempRules({
        budget: group.rules.budget || "",
        prohibited: group.rules.prohibited || "",
        style: group.rules.style || "",
        notes: group.rules.notes || "",
      });
    }
  }, [group]);

  const inviteUrl = `${window.location.origin}/group/${groupId}/join`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMatching = () => {
    runMatching(groupId);
    alert("Matching completed!");
  };

  const toggleResult = () => {
    const ok = confirm(
      "This will show all assignment results to the admin.\n\n" +
      "If you are also a participant, it may spoil the surprise.\n" +
      "Do you want to proceed?"
    );
    if (ok) setResultVisible(true);
  };

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10 space-y-6">

        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

        {/* --- Group Info --- */}
        <Card>
          <p className="text-gray-500 text-sm mb-2">Group Name</p>
          <h2 className="text-xl font-semibold">{group.name}</h2>
        </Card>

        {/* --- Owner self-join --- */}
        {!group.members.find(m => m.id === group.ownerId) && (
          <Card>
            <h3 className="text-lg font-semibold mb-3">Would you like to join as a participant?</h3>

            <label className="block mb-2 font-medium">Name</label>
            <input
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="w-full border px-3 py-2 rounded mb-3"
            />

            <label className="block mb-2 font-medium">Things you like</label>
            <textarea
              value={ownerLikes}
              onChange={(e) => setOwnerLikes(e.target.value)}
              className="w-full border px-3 py-2 rounded mb-3"
            />

            <label className="block mb-2 font-medium">Things you dislike</label>
            <textarea
              value={ownerDislikes}
              onChange={(e) => setOwnerDislikes(e.target.value)}
              className="w-full border px-3 py-2 rounded mb-3"
            />

            <button
              onClick={() => {
                addMember(
                  groupId,
                  {
                    realName: ownerName,
                    likes: ownerLikes,
                    dislikes: ownerDislikes,
                    notes: ""
                  },
                  group.ownerId
                );

                alert("You have been added as a participant!");
                router.refresh();
              }}
              className="w-full bg-blue-600 text-white py-2 rounded"
            >
              Join the group
            </button>
          </Card>
        )}

        {/* --- Member List --- */}
        <Card>
          <h3 className="text-lg font-semibold mb-3">Members</h3>

          {group.members.length === 0 ? (
            <p className="text-gray-500">No members yet</p>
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

        {/* --- Invite Link --- */}
        <Card>
          <h3 className="text-lg font-semibold mb-3">Invite Link</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={inviteUrl}
              readOnly
              className="flex-1 border px-2 py-1 rounded"
            />
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              {copied ? "Copied ✔" : "Copy"}
            </button>
          </div>
        </Card>

        {/* --- Matching --- */}
        <Card>
          <h3 className="text-lg font-semibold mb-3">Matching</h3>

          <button
            onClick={handleMatching}
            className="w-full bg-green-600 text-white py-2 rounded"
          >
            Run Matching
          </button>

          <button
            onClick={toggleResult}
            className="w-full bg-gray-700 text-white py-2 rounded mt-3"
          >
            View Results (Admin Only)
          </button>

          {resultVisible && (
            <div className="mt-4 p-3 bg-gray-100 rounded">
              <h4 className="font-semibold mb-2">Assignment Results</h4>
              <ul className="space-y-1">
                {Object.entries(group.assignments).map(([giver, receiver]) => (
                  <li key={giver}>
                    🎁 {giver} → <strong>{receiver}</strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        {/* --- Rule Editor --- */}
        <Card>
          <h3 className="text-lg font-semibold mb-3">Group Rules</h3>

          <label className="block mb-1 text-sm">Budget</label>
          <input
            value={tempRules.budget}
            onChange={(e) =>
              setTempRules({ ...tempRules, budget: e.target.value })
            }
            className="w-full border px-3 py-2 rounded mb-3"
          />

          <label className="block mb-1 text-sm">Restrictions</label>
          <textarea
            value={tempRules.prohibited}
            onChange={(e) =>
              setTempRules({ ...tempRules, prohibited: e.target.value })
            }
            className="w-full border px-3 py-2 rounded mb-3"
          />

          <label className="block mb-1 text-sm">Exchange Method</label>
          <input
            value={tempRules.style}
            onChange={(e) =>
              setTempRules({ ...tempRules, style: e.target.value })
            }
            className="w-full border px-3 py-2 rounded mb-3"
          />

          <label className="block mb-1 text-sm">Notes</label>
          <textarea
            value={tempRules.notes}
            onChange={(e) =>
              setTempRules({ ...tempRules, notes: e.target.value })
            }
            className="w-full border px-3 py-2 rounded mb-3"
          />

          <button
            onClick={() => {
              updateGroupRules(groupId, tempRules);
              alert("Rules updated!");
            }}
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            Save Rules
          </button>
        </Card>
      </main>
    </>
  );
}
