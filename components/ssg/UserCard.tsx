type Props = {
  name: string;
  email: string;
};

export default function UserCard({ name, email }: Props) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <h3 className="text-xl font-semibold">{name}</h3>

      <p className="mt-2 text-sm text-zinc-500">{email}</p>

      <div className="mt-4 inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
        SSG
      </div>
    </div>
  );
}
