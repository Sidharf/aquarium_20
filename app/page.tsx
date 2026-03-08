import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a1628] flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-display font-bold text-[#3EC6B6] mb-6">
        Aquarium
      </h1>
      <p className="text-[#E6EAF0] mb-8 text-center max-w-md">
        Interactive 3D fish tank with realistic water, fish, and decorations.
      </p>
      <Link
        href="/s1"
        className="px-6 py-3 bg-[#3EC6B6] hover:bg-[#4CD3A1] text-[#1F2933] font-semibold rounded-lg transition-colors"
      >
        Enter Aquarium
      </Link>
    </main>
  );
}
