"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import JoinModal from "@/components/JoinModal";
import Link from "next/link";

import {
  getGroup,
  addMember,
  runMatching,
  updateGroupRules,
  getMember
} from "@/lib/storage";

export default function AdminPage() {
  const { groupId } = useParams();
  const router = useRouter();
  const group = getGroup(groupId);

  const [showJoinModal, setShowJoinModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [resultWarning, setResultWarning] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const [myId, setMyId] = useState<string | null>(null);

  const [tempRules, setTempRules] = useState({
    budget: "",
    prohibited: "",
    style: "",
    notes: "",
  });

  useEffect(() => {
    setMyId(localStorage.getItem("bys-current-member"));
  }, []);

  useEffect(() => {
    if (group?.rules) {
      setTempRules({
        budget: group.rules.budget || "",
        prohibited: group.rules.prohibited || "",
        style: group.rules.style || "",
        notes: group.rules.notes || "",
      });
    }
  }, []);

  if (!group) return <p>Group not found</p>;

  const isMember = myId && group.members.some((m) => m.id === myId);
  const inviteUrl = `${window.location.origin}/group/${groupId}/join`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMailInvite = () => {
    if (!inviteEmail) {
      alert("Please enter an email address.");
      return;
    }

    const subject = encodeURIComponent("You're invited to join a Secret Santa group!");
    const body = encodeURIComponent(
      `Hi!\n\nYou have been invited to join the Secret Santa group: ${group.name}\n\n` +
      `Join using this link:\n${inviteUrl}\n\n` +
      `Gift Exchange Date: ${group.date}\n\n` +
      `Happy gifting! 🎁`
    );

    const mailto = `mailto:${inviteEmail}?subject=${subject}&body=${body}`;

    // aタグで確実にトリガー
    const link = document.createElement("a");
    link.href = mailto;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  const handleJoinSubmit = ({ name, likes, dislikes }) => {
    addMember(
      groupId,
      { realName: name, likes, dislikes, notes: "" },
      group.ownerId
    );
    setShowJoinModal(false);
    router.refresh();
  };

  const canMatch = group.members.length >= 2;

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10 space-y-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>

          <div className="flex gap-2">
            <Link
              href={`/group/${groupId}`}
              className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded shadow hover:bg-blue-700"
            >
              Group Details
            </Link>

            {isMember && (
              <Link
                href={`/group/${groupId}/mypage`}
                className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded shadow hover:bg-blue-700"
              >
                My Page
              </Link>
            )}
          </div>
        </div>


        {/* =====================
            Group Summary
        ====================== */}
        <Card>
          <h2 className="text-lg font-semibold mb-3">Group Summary</h2>

          <p><strong>Name:</strong> {group.name}</p>
          <p><strong>Description:</strong> {group.desc}</p>
          <p><strong>Gift Exchange Date:</strong> {group.date}</p>
        </Card>

        {/* =====================
            Group Rules
        ====================== */}
        <Card>
          <h3 className="text-lg font-semibold mb-3">Group Rules</h3>

          <label className="block text-sm mb-1">Budget</label>
          <input
            value={tempRules.budget}
            onChange={(e) => setTempRules({ ...tempRules, budget: e.target.value })}
            className="w-full border px-3 py-2 rounded mb-3"
          />

          <label className="block text-sm mb-1">Restrictions</label>
          <textarea
            value={tempRules.prohibited}
            onChange={(e) =>
              setTempRules({ ...tempRules, prohibited: e.target.value })
            }
            className="w-full border px-3 py-2 rounded mb-3"
          />

          <label className="block text-sm mb-1">Exchange Method</label>
          <input
            value={tempRules.style}
            onChange={(e) =>
              setTempRules({ ...tempRules, style: e.target.value })
            }
            className="w-full border px-3 py-2 rounded mb-3"
          />

          <label className="block text-sm mb-1">Notes</label>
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

        {/* =====================
            Members
        ====================== */}
        <Card>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold">Members</h3>

            {!isMember && (
              <button
                className="text-sm bg-blue-600 text-white px-3 py-1 rounded"
                onClick={() => setShowJoinModal(true)}
              >
                Join as Participant
              </button>
            )}
          </div>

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

        {/* =====================
            Invite Link + Email
        ====================== */}
        <Card>
          <h3 className="text-lg font-semibold mb-3">Invite</h3>

          <div className="flex gap-2 mb-4">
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

          <h4 className="text-sm font-medium mb-1">Invite by Email</h4>
          <div className="flex gap-2">
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="example@email.com"
              className="flex-1 border px-3 py-2 rounded"
            />

            <button
              onClick={handleMailInvite}
              className="px-4 py-2 bg-green-600 text-white rounded"
            >
              Send
            </button>

          </div>
        </Card>

        {/* =====================
            Matching
        ====================== */}
        <Card>
          <h3 className="text-lg font-semibold mb-3">Matching</h3>

          <button
            disabled={!canMatch}
            onClick={() => runMatching(groupId)}
            className={`w-full py-2 rounded text-white 
              ${canMatch ? "bg-green-600" : "bg-gray-400 cursor-not-allowed"}`}
          >
            {canMatch ? "Run Matching" : "Need at least 2 members"}
          </button>

          <button
            onClick={() => setResultWarning(!resultWarning)}
            className="w-full bg-gray-700 text-white py-2 rounded mt-3"
          >
            View Results
          </button>

          {/* Custom Warning */}
          {resultWarning && !showResults && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-300 rounded">
              <p className="text-yellow-700">
                Viewing results will spoil the surprise if you are also a participant.
              </p>
              <button
                className="mt-3 px-3 py-1 bg-yellow-600 text-white rounded"
                onClick={() => setShowResults(true)}
              >
                I understand. Show results.
              </button>
            </div>
          )}

          {/* Assignment Results */}
          {showResults && (
            <div className="mt-4 p-3 bg-gray-100 rounded">
              <h4 className="font-semibold mb-2">Assignment Results</h4>
              <ul className="space-y-1">
                {Object.entries(group.assignments).map(([giverId, receiverId]) => {
                  const giver = getMember(groupId, giverId)?.realName || giverId;
                  const receiver = getMember(groupId, receiverId)?.realName || receiverId;

                  return (
                    <li key={giverId}>
                      🎁 {giver} → <strong>{receiver}</strong>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </Card>
      </main>

      {/* Join Modal */}
      {showJoinModal && (
        <JoinModal
          onClose={() => setShowJoinModal(false)}
          onSubmit={handleJoinSubmit}
        />
      )}
    </>
  );
}
