"use client";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function GroupDetail() {
  const dummyMembers = ["SnowFox", "JingleBear", "MintElf"];

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10 space-y-6">
        <Card>
          <h2 className="text-xl font-semibold mb-2">Group Name (Dummy)</h2>
          <p className="text-gray-700 mb-6">
            This is an anonymous gift exchange group.
          </p>

          <h3 className="font-medium mb-2">Members</h3>
          <ul className="list-disc ml-6 text-gray-700 mb-6">
            {dummyMembers.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>

          <Button
            onClick={() => {
              alert("Matching executed!");
              window.location.href = "/group/123/assignment";
            }}
          >
            Run Matching
          </Button>
        </Card>
      </main>
    </>
  );
}
