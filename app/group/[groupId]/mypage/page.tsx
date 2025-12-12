"use client";

import { useParams } from "next/navigation";
import { getAssignment, getMember, getGroup } from "@/lib/storage";
import Header from "@/components/Header";
import Card from "@/components/Card";
import { useEffect, useState } from "react";
import Link from "next/link";
import MatchModal from "@/components/MatchModal";
import EditableForSanta from "@/components/EditableForSanta";

export default function MyAssignmentPage() {
  const { groupId } = useParams();
  const [myId, setMyId] = useState<string | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const uid = localStorage.getItem("bys-current-member");
    setMyId(uid);

    if (uid) {
      const saved = localStorage.getItem(`reveal-${groupId}-${uid}`);
      if (saved === "true") {
        setRevealed(true);
      }
    }
  }, [groupId]);

  if (!myId) return <p>Your participant record was not found.</p>;

  const group = getGroup(groupId);
  const receiverId = getAssignment(groupId, myId);
  const receiver = receiverId ? getMember(groupId, receiverId) : null;

  const hasSanta = receiverId != null;

  const handleReveal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setRevealed(true);

    localStorage.setItem(`reveal-${groupId}-${myId}`, "true");
  };

  return (
    <>
      <Header title="My Page" />

      <main className="max-w-xl mx-auto px-4 py-10 space-y-6">

        {/* ------------------------------
            Gift Recipient
        ------------------------------ */}
        <Card>
          <h2 className="text-xl font-bold mb-4">Your Gift Recipient 🎁</h2>

          {!receiver ? (
            <p className="text-gray-600">Matching has not been completed yet.</p>
          ) : !revealed ? (
            <div className="text-center space-y-4 py-4">
              <div className="opacity-70 text-gray-500 italic">
                A surprise is waiting for you… 🎄
              </div>

              <button
                onClick={handleReveal}
                className="
                  px-6 py-3 rounded-xl bg-white font-semibold
                  shadow-md hover:shadow-lg transition-all
                  border border-transparent
                "
                style={{
                  borderImage:
                    "linear-gradient(to right, #ef4444, #dc2626, #facc15) 1",
                  borderWidth: "2px",
                }}
              >
                Reveal Your Match 🎁
              </button>
            </div>
          ) : (
            // Reveal 済み → 相手情報表示
            <div className="space-y-2 fade-in">
              <p><strong>Name:</strong> {receiver.realName}</p>
              <p><strong>Likes:</strong> {receiver.likes}</p>
              <p><strong>Dislikes:</strong> {receiver.dislikes}</p>

              <Link
                href={`/group/${groupId}/chat/give`}
                className="text-blue-600 underline inline-block mt-3"
              >
                Chat with your recipient
              </Link>
            </div>
          )}
        </Card>

        {/* ------------------------------
            Secret Santa (no reveal)
        ------------------------------ */}
        <Card>
          <h2 className="text-xl font-bold mb-4">Your Secret Santa 🎅</h2>

          {!hasSanta ? (
            <p className="text-gray-600">Matching has not been completed yet.</p>
          ) : (
            <>
              <p className="text-gray-700 mb-4">
                Someone is preparing something special for you… 🌟  
                Your Santa will use your preferences below to choose the perfect gift!
              </p>

              {/* --- Editable Profile for Santa --- */}
              <EditableForSanta groupId={groupId} myId={myId} />
              
              <Link
                href={`/group/${groupId}/chat/receive`}
                className="text-blue-600 underline inline-block mt-4"
              >
                View messages from your Santa
              </Link>
            </>
          )}
        </Card>


        {/* Back */}
        <Link href={`/group/${groupId}`} className="text-blue-600 underline inline-block">
          ← Back to Group Details
        </Link>
      </main>

      {/* Reveal Modal */}
      {showModal && receiver && (
        <MatchModal receiver={receiver} onClose={handleCloseModal} />
      )}

      {/* Fade-in animation */}
      <style jsx>{`
        .fade-in {
          animation: fadeIn 0.6s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
