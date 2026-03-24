import { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import CreatorRow from '../components/CreatorRow';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import { movies } from '../data/movies';
import { creators } from '../data/creators';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const localContent = movies.filter(m => m.isLocal);
  const internationalContent = movies.filter(m => !m.isLocal);
  const trending = [...movies].sort(() => 0.5 - Math.random());
  const newReleases = [...movies].reverse();

  const localCreators = creators.filter(c => c.isLocal);
  const internationalCreators = creators.filter(c => !c.isLocal);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-black"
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
      <Hero />
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pt-8">
          <MovieRow title="Trending Now" movies={trending} onPlayVideo={setSelectedVideo} />
          <MovieRow title="Proudly South African 🇿🇦" movies={localContent} onPlayVideo={setSelectedVideo} />
          <CreatorRow title="Featured SA Creators 🇿🇦" creators={localCreators} onPlayVideo={setSelectedVideo} />
          <MovieRow title="New Releases" movies={newReleases} onPlayVideo={setSelectedVideo} />
          <CreatorRow title="Global Creator Stars 🌍" creators={internationalCreators} onPlayVideo={setSelectedVideo} />
          <MovieRow title="International Hits 🌍" movies={internationalContent} onPlayVideo={setSelectedVideo} />
        </div>
      </div>
      
      {/* Features Section */}
      <Features />
      
      {/* Testimonials Section */}
      <Testimonials />
      
      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-black to-[#4ade80]/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter">
              Ready to Start{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] to-green-400">
                Streaming
              </span>
              ?
            </h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Join 50,000+ subscribers watching exclusive South African content and global hits. 
              Start your 7-day free trial today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/subscription"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-black px-10 py-5 rounded-xl font-bold transition-all hover:scale-105 shadow-2xl shadow-[#4ade80]/30 text-lg"
              >
                Start Free Trial
              </a>
              <a
                href="/explore"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-10 py-5 rounded-xl font-bold transition-all border border-white/10 hover:scale-105 text-lg"
              >
                Browse Content
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-6">
              No credit card required for trial • Cancel anytime • 7-day free trial
            </p>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
