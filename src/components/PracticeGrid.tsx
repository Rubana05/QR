import PracticeCard from './PracticeCard';
import type { Track } from '@/data/tracks';

interface PracticeGridProps {
  tracks: Track[];
}

export default function PracticeGrid({ tracks }: PracticeGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tracks.map((track) => (
        <PracticeCard key={track.id} track={track} />
      ))}
    </div>
  );
}