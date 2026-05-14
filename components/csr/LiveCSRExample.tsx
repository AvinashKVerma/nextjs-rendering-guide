import UserCard from "./UserCard";

type User = {
  id: number;
  name: string;
  email: string;
};

type Props = {
  users: User[];
  loading: boolean;
};

export default function LiveCSRExample({ users, loading }: Props) {
  return (
    <section id="live-example">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Live CSR Example</h2>

        <p className="mt-3 text-zinc-600">Users below are fetched in browser using useEffect.</p>
      </div>

      {loading ? (
        <div className="mt-10 flex h-40 items-center justify-center rounded-2xl border border-zinc-200 bg-white">
          <p className="text-zinc-500">Loading users...</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <UserCard key={user.id} name={user.name} email={user.email} />
          ))}
        </div>
      )}
    </section>
  );
}
