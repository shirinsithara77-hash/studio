import Stories from '@/components/stories';
import SnapCard from '@/components/snap-card';
import { snaps, stories } from '@/lib/data';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <Stories stories={stories} />
      <div className="flex items-center">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight">Recent Snaps</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {snaps.map((snap) => (
          <SnapCard key={snap.id} snap={snap} />
        ))}
      </div>
    </main>
  );
}
