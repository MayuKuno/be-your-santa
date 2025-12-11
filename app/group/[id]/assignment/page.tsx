"use client";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function AssignmentPage() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Your Match</h2>

          <p className="text-gray-700 mb-6 text-lg">🎁 MintElf</p>

          <Button
            onClick={() => (window.location.href = "/group/123/chat")}
          >
            Open Chat
          </Button>
        </Card>
      </main>
    </>
  );
}
