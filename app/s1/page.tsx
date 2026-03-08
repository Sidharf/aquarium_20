'use client';

import dynamic from 'next/dynamic';

const AquariumScene = dynamic(() => import('@/components/AquariumScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen bg-[#0a1628] flex items-center justify-center">
      <div className="text-[#3EC6B6] font-display text-xl animate-pulse">
        Loading aquarium...
      </div>
    </div>
  ),
});

export default function S1Page() {
  return (
    <main className="w-full h-screen overflow-hidden">
      <AquariumScene />
    </main>
  );
}
