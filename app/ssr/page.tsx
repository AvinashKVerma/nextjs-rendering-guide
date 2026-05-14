import {
  HeroSection,
  LiveSSRExample,
  OldVsNewSSR,
  SectionNavigation,
  SSRFeatures,
  SSRFlow,
  VerifySSR,
  WhatIsSSR,
} from "@/components/ssr";

type User = {
  id: number;
  name: string;
  email: string;
};

async function getUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });

  return res.json();
}

export default async function SSRPage() {
  const users = await getUsers();

  return (
    <main className="min-h-screen bg-[#fafafa] p-6 text-zinc-900">
      <div className="mx-auto max-w-6xl">
        <HeroSection />
        <SectionNavigation />
        <WhatIsSSR />
        <OldVsNewSSR />
        <SSRFlow />
        <SSRFeatures />
        <VerifySSR />
        <LiveSSRExample users={users} />
      </div>
    </main>
  );
}
