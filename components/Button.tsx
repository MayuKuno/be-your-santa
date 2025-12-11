"use client";

import clsx from "clsx";

export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const base = "px-4 py-2 rounded-md font-medium transition";
  const styles =
    variant === "primary"
      ? "bg-black text-white hover:bg-gray-800"
      : "bg-gray-200 text-gray-800 hover:bg-gray-300";

  return (
    <button type={type} onClick={onClick} className={clsx(base, styles, className)}>
      {children}
    </button>
  );
}
