import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Creator } from '../data/creators';
import CreatorCard from './CreatorCard';

interface CreatorRowProps {
  title: string;
  creators: Creator[];
  onPlayVideo: (url: string) => void;
}

export default function CreatorRow({ title, creators, onPlayVideo }: CreatorRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-6 relative group">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
      </div>

      <div className="relative max-w-[1400px] mx-auto">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-40 w-12 bg-black/50 hover:bg-black/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>

        {/* Scroll Container */}
        <div
          ref={rowRef}
          className="flex overflow-x-auto gap-4 px-4 sm:px-6 lg:px-8 pb-8 pt-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {creators.map((creator) => (
            <div key={creator.id} className="snap-start shrink-0 w-[200px] md:w-[240px]">
              <CreatorCard creator={creator} onPlayVideo={onPlayVideo} />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-40 w-12 bg-black/50 hover:bg-black/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>
  );
}
