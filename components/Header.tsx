import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          BeYourSanta
        </Link>
        <nav className="space-x-4 text-sm text-gray-600">
          <Link href="/">Home</Link>
          <Link href="/group/create">Create Group</Link>
        </nav>
      </div>
    </header>
  );
}
