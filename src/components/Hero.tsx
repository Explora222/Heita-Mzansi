import { useState, useEffect } from 'react';
import { Play, Info, Plus, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { heroMovie } from '../data/movies';
import { Link } from 'react-router-dom';

export default function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVideoPlaying(true);
    }, 3000); // Autoplay after 3 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative h-[85vh] w-full overflow-hidden bg-black">
      {/* Background Image / Video */}
      <div className="absolute inset-0">
        <img
          src={heroMovie.thumbnailUrl}
          alt={heroMovie.title}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            isVideoPlaying ? 'opacity-0' : 'opacity-70'
          }`}
          referrerPolicy="no-referrer"
        />
        {isVideoPlaying && (
          <video
            src={heroMovie.videoUrl}
            autoPlay
            muted
            loop
            className="w-full h-full object-cover opacity-70"
          />
        )}
        {/* Gradient Overlays for Cinematic Feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl"
        >
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="flex items-center gap-1 bg-[#4ade80]/10 border border-[#4ade80]/30 backdrop-blur-sm px-3 py-1 rounded-full">
              <Star className="w-4 h-4 text-[#4ade80] fill-[#4ade80]" />
              <span className="text-[#4ade80] text-xs font-bold uppercase tracking-wider">
                #1 SA Streaming Platform
              </span>
            </div>
            <span className="bg-white/20 backdrop-blur-md text-white text-xs px-2 py-0.5 rounded border border-white/10">
              {heroMovie.rating}
            </span>
            {heroMovie.isLocal && (
              <span className="text-xl" title="South African Content">🇿🇦</span>
            )}
          </motion.div>

          {/* Main Headline - Stronger Value Prop */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tighter leading-none"
          >
            Where Africa{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] to-green-400">
              Meets the World
            </span>
          </motion.h1>

          {/* Subtitle - Clear Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg text-gray-300 mb-6 line-clamp-3 font-medium max-w-2xl leading-relaxed"
          >
            Stream exclusive South African series, films & podcasts alongside global hits. 
            From <span className="text-white font-semibold">Shaka Ilembe</span> to{" "}
            <span className="text-white font-semibold">The Crown</span> – all in stunning 4K HDR.
          </motion.p>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap items-center gap-6 mb-8"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#4ade80] to-green-500 border-2 border-black"
                  />
                ))}
              </div>
              <span className="text-sm text-gray-400">
                <strong className="text-white font-bold">50K+</strong> subscribers
              </span>
            </div>
            <div className="h-4 w-px bg-white/20" />
            <div className="flex items-center gap-1 text-sm text-gray-400">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-white font-bold">4.9</span>
              <span className="text-gray-500">/ 5 rating</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              to="/subscription"
              className="group flex items-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#4ade80]/25"
            >
              <Play className="w-5 h-5 fill-current" />
              Start Free Trial
              <span className="text-xs opacity-70 ml-1">7 days free</span>
            </Link>
            <Link
              to={`/detail/${heroMovie.id}`}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold transition-all border border-white/10 hover:scale-105 active:scale-95"
            >
              <Info className="w-5 h-5" />
              Learn More
            </Link>
          </motion.div>

          {/* Feature Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-4 sm:gap-6 mt-6 pt-6 border-t border-white/10"
          >
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
              <span>4K Ultra HD</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
              <span>Dolby Atmos</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
              <span>Offline Downloads</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
              <span>Cancel Anytime</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
