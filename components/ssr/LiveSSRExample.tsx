import Link from "next/link";
import UserCard from "./UserCard";

type User = {
  id: number;
  name: string;
  email: string;
};

type Props = {
  users: User[];
};

export default function LiveSSRExample({ users }: Props) {
  return (
    <section id="live-example">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Live SSR Example</h2>

          <p className="mt-3 text-zinc-600">Users below are fetched on server.</p>
        </div>

        <Link
          href="/csr"
          className="rounded-full border border-zinc-300 px-5 py-2 text-sm font-medium transition hover:bg-zinc-100"
        >
          Compare with CSR
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <UserCard key={user.id} name={user.name} email={user.email} />
        ))}
      </div>
    </section>
  );
}
