import {
  HeroSection,
  SectionNavigation,
  WhatIsISR,
  OldVsNewISR,
  ISRFlow,
  ISRFeatures,
  VerifyISR,
  LiveISRExample,
} from "@/components/isr";

type User = {
  id: number;
  name: string;
  email: string;
};

async function getUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    next: {
      revalidate: 10,
    },
  });

  return res.json();
}

export default async function ISRPage() {
  const users = await getUsers();

  return (
    <main className="min-h-screen bg-[#fafafa] p-6 text-zinc-900">
      <div className="mx-auto max-w-6xl">
        <HeroSection />
        <SectionNavigation />
        <WhatIsISR />
        <OldVsNewISR />
        <ISRFlow />
        <ISRFeatures />
        <VerifyISR />
        <LiveISRExample users={users} />
      </div>
    </main>
  );
}
