"use client";

import { useEffect, useState } from "react";

import {
  HeroSection,
  SectionNavigation,
  WhatIsCSR,
  CSRFlow,
  CSRFeatures,
  VerifyCSR,
  LiveCSRExample,
} from "@/components/csr";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function CSRPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        const data = await res.json();

        setUsers(data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <main className="min-h-screen bg-[#fafafa] p-6 text-zinc-900">
      <div className="mx-auto max-w-6xl">
        <HeroSection />

        <SectionNavigation />

        <WhatIsCSR />

        <CSRFlow />

        <CSRFeatures />

        <VerifyCSR />

        <LiveCSRExample users={users} loading={loading} />
      </div>
    </main>
  );
}
