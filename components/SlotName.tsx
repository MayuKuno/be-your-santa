"use client";

import { useEffect, useState } from "react";

const LETTERS = [
  "A","B","C","D","E","F","G","H","I","J",
  "K","L","M","N","O","P","Q","R","S","T",
  "U","V","W","X","Y","Z"
];

export default function SlotName({ finalName }) {
  const [display, setDisplay] = useState("???");
  const [rolling, setRolling] = useState(true);

  useEffect(() => {
    let count = 0;

    const interval = setInterval(() => {
      count++;
      const random = Array(3)
        .fill("")
        .map(() => LETTERS[Math.floor(Math.random() * LETTERS.length)])
        .join("");

      setDisplay(random);

      if (count > 20) clearInterval(interval);

      if (count === 20) {
        setTimeout(() => {
          setDisplay(finalName);
          setRolling(false);
        }, 300);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [finalName]);

  return (
    <div
      className={`
        text-xl font-bold text-center mt-2 
        transition-all duration-300
        ${rolling ? "opacity-70" : "opacity-100 text-red-600"}
      `}
    >
      {display}
    </div>
  );
}
