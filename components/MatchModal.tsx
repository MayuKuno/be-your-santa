"use client";

import { useEffect, useRef } from "react";
import Lottie from "lottie-react";
import giftAnimation from "@/app/lottie/gift-open.json";
import SlotName from "@/components/SlotName";

export default function MatchModal({ receiver, onClose }) {
  const lottieRef = useRef(null);

  useEffect(() => {
    if (lottieRef.current) {
      lottieRef.current.play();
    }
  }, []);

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeSlow">

      <div
        className="bg-white rounded-2xl p-6 w-80 shadow-2xl relative animate-popSlow border-2"
      >
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="flex justify-center mb-1">
          <Lottie
            lottieRef={lottieRef}
            animationData={giftAnimation}
            loop={false}
            autoplay={false}
            style={{ width: 180 }}
          />
        </div>

        <h2 className="text-xl font-bold text-center mb-3 text-red-600">
          Your Match is...
        </h2>

        <h2 className="text-xl font-bold text-center mb-3">
          <SlotName finalName={receiver.realName} />
        </h2>

        <div className="space-y-1 text-center">
          <p><strong>Likes:</strong> {receiver.likes}</p>
          <p><strong>Dislikes:</strong> {receiver.dislikes}</p>
        </div>

        <button
          className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
          onClick={onClose}
        >
          Close
        </button>
      </div>

      <style jsx>{`
        .animate-fadeSlow {
          animation: fadeSlow 0.35s ease forwards;
        }
        @keyframes fadeSlow {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-popSlow {
          animation: popSlow 0.55s cubic-bezier(0.25, 1, 0.3, 1) forwards;
        }
        @keyframes popSlow {
          0% { transform: scale(0.7); opacity: 0; }
          60% { transform: scale(1.03); opacity: 1; }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
