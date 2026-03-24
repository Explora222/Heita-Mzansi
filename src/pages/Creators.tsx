import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Play, X } from 'lucide-react';
import { creators } from '../data/creators';
import { Link } from 'react-router-dom';

export default function Creators() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-black pt-24 pb-20"
    >
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedVideo(null)}>
          <div className="relative w-full max-w-4xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <iframe
              src={selectedVideo}
              className="w-full h-full rounded-lg"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Featured Creators</h1>
          <p className="text-lg text-gray-400 max-w-2xl">Discover exclusive content from your favorite digital creators, brought directly to your screen in stunning high definition.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {creators.map((creator) => (
            <Link key={creator.id} to={`/detail/creator-${creator.id}`}>
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-zinc-900 rounded-2xl overflow-hidden border border-white/10 group cursor-pointer"
              >
                <div className="h-32 relative">
                  <img src={creator.cover} alt="Cover" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
                </div>

                <div className="px-6 pb-6 relative">
                  <div className="w-24 h-24 rounded-full border-4 border-zinc-900 overflow-hidden absolute -top-12 left-6 bg-zinc-800">
                    <img src={creator.image} alt={creator.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="mt-14">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-xl font-bold text-white">{creator.name}</h3>
                      {creator.isLocal && <span title="South African Creator" className="text-lg">🇿🇦</span>}
                    </div>
                    <p className="text-sm text-[#4ade80] font-medium mb-3">{creator.category}</p>
                    <p className="text-sm text-gray-400 mb-4 line-clamp-3">{creator.description}</p>

                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-sm font-bold text-white">{creator.followers} <span className="text-gray-500 font-normal">Fans</span></span>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedVideo(creator.videoUrl);
                        }}
                        className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                      >
                        <Play className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
