import {
  HeroSection,
  SectionNavigation,
  WhatIsSSG,
  SSGFlow,
  SSGFeatures,
  VerifySSG,
  LiveSSGExample,
} from "@/components/ssg";

type User = {
  id: number;
  name: string;
  email: string;
};

async function getUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");

  return res.json();
}

export default async function SSGPage() {
  const users = await getUsers();

  return (
    <main className="min-h-screen bg-[#fafafa] p-6 text-zinc-900">
      <div className="mx-auto max-w-6xl">
        <HeroSection />
        <SectionNavigation />
        <WhatIsSSG />
        <SSGFlow />
        <SSGFeatures />
        <VerifySSG />
        <LiveSSGExample users={users} />
      </div>
    </main>
  );
}
