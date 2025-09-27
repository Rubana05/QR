import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import type { Track } from '@/data/tracks';

interface PracticeCardProps {
  track: Track;
}

export default function PracticeCard({ track }: PracticeCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 bg-white border-gray-200">
      <div className={`h-2 ${track.color} rounded-t-lg`} />
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 ${track.color} rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm`}>
            {track.icon}
          </div>
          <Badge variant="secondary" className="text-xs">
            {track.difficulty}
          </Badge>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {track.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {track.description}
        </p>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">
            {track.problems} problems
          </span>
          <a 
            href={track.href}
            className="text-blue-600 hover:text-blue-500 transition-colors font-medium text-sm"
          >
            Start Learning →
          </a>
        </div>
      </CardContent>
    </Card>
  );
}