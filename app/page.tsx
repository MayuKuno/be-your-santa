"use client";
export const dynamic = "force-dynamic";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function Home() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <Card>
          <h1 className="text-2xl font-bold mb-4">Welcome to BeYourSanta</h1>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Create a private group and exchange gifts anonymously. No
            registration required — join via a shared link.
          </p>

          <Button onClick={() => (window.location.href = "/group/create")}>
            Create a Group
          </Button>
        </Card>
      </main>
    </>
  );
}
