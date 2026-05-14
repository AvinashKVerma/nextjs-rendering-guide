import UserCard from "./UserCard";

type User = {
  id: number;
  name: string;
  email: string;
};

type Props = {
  users: User[];
};

export default function LiveSSGExample({ users }: Props) {
  return (
    <section id="live-example">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Live SSG Example</h2>

        <p className="mt-3 text-zinc-600">Users below are statically generated during build time.</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <UserCard key={user.id} name={user.name} email={user.email} />
        ))}
      </div>
    </section>
  );
}
