import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import CreatorCard from '../components/CreatorCard';
import { movies } from '../data/movies';
import { creators } from '../data/creators';
import { motion } from 'motion/react';
import { Filter, X } from 'lucide-react';

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState(searchParams.get('filter') || 'all');
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const searchQuery = searchParams.get('q') || '';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const filterParam = searchParams.get('filter');
    if (filterParam) setFilter(filterParam);
  }, [searchParams]);

  const filteredMovies = movies.filter(movie => {
    // Filter by type/region
    let matchesFilter = true;
    if (filter === 'local') matchesFilter = movie.isLocal && movie.type !== 'podcast';
    if (filter === 'intl') matchesFilter = !movie.isLocal && movie.type !== 'podcast';
    if (filter === 'podcast') matchesFilter = movie.type === 'podcast';
    if (filter === 'creators') matchesFilter = false;

    // Filter by search query
    let matchesSearch = true;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      matchesSearch =
        movie.title.toLowerCase().includes(q) ||
        movie.genre.toLowerCase().includes(q) ||
        movie.cast.some(c => c.toLowerCase().includes(q));
    }

    return matchesFilter && matchesSearch;
  });

  const filteredCreators = creators.filter(creator => {
    let matchesFilter = true;
    if (filter === 'local') matchesFilter = creator.isLocal;
    if (filter === 'intl') matchesFilter = !creator.isLocal;
    if (filter === 'podcast') matchesFilter = false;
    if (filter === 'creators') matchesFilter = true;

    let matchesSearch = true;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      matchesSearch =
        creator.name.toLowerCase().includes(q) ||
        creator.category.toLowerCase().includes(q) ||
        creator.description.toLowerCase().includes(q);
    }

    return matchesFilter && matchesSearch;
  });

  const showCreators = filter === 'creators' || filter === 'all';
  const showMovies = filter !== 'creators';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-black pt-24 pb-20 px-4 sm:px-6 lg:px-8"
    >
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4" onClick={() => setSelectedVideo(null)}>
          <div className="relative w-full max-w-5xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>
            <iframe
              src={selectedVideo}
              className="w-full h-full rounded-lg"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              title="Video Player"
            />
          </div>
        </div>
      )}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h1 className="text-4xl font-black text-white tracking-tight">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Explore'}
          </h1>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-400">
              <Filter className="w-5 h-5" />
              <span className="text-sm font-medium uppercase tracking-wider">Filter by:</span>
            </div>
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setSearchParams(prev => {
                  prev.set('filter', e.target.value);
                  return prev;
                });
              }}
              className="bg-zinc-900 text-white border border-zinc-700 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#4ade80]"
            >
              <option value="all">All Content</option>
              <option value="local">South African 🇿🇦</option>
              <option value="intl">International 🌍</option>
              <option value="podcast">Podcasts 🎙️</option>
              <option value="creators">Creators ⭐</option>
            </select>
          </div>
        </div>

        {showMovies && (
          <>
            {filteredMovies.length === 0 && filter !== 'creators' ? (
              <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-400">No content found.</h2>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                {filteredMovies.map(movie => (
                  <MovieCard key={movie.id} movie={movie} onPlayVideo={setSelectedVideo} />
                ))}
              </div>
            )}
          </>
        )}

        {showCreators && (
          <>
            <h2 className="text-2xl font-bold text-white mb-6">Featured Creators</h2>
            {filteredCreators.length === 0 ? (
              <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-400">No creators found.</h2>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {filteredCreators.map(creator => (
                  <CreatorCard key={creator.id} creator={creator} onPlayVideo={setSelectedVideo} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}
