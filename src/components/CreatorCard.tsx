import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { Creator } from '../data/creators';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface CreatorCardProps {
  creator: Creator;
  key?: string | number;
  onPlayVideo: (url: string) => void;
}

export default function CreatorCard({ creator, onPlayVideo }: CreatorCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link to={`/detail/creator-${creator.id}`}>
      <motion.div
        className="relative rounded-lg overflow-hidden cursor-pointer group bg-zinc-900 aspect-[3/4] shadow-lg"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05, zIndex: 50 }}
        transition={{ duration: 0.3 }}
      >
        <img
          src={creator.cover}
          alt={creator.name}
          className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
          referrerPolicy="no-referrer"
        />

        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-16 h-16 rounded-full border-4 border-zinc-900 overflow-hidden absolute -top-8 left-4 bg-zinc-800">
            <img src={creator.image} alt={creator.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>

          <div className="mt-10">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-white font-bold text-lg truncate">{creator.name}</h3>
              {creator.isLocal && <span title="South African Creator" className="text-lg">🇿🇦</span>}
            </div>
            <p className="text-sm text-[#4ade80] font-medium mb-2">{creator.category}</p>
            <p className="text-xs text-gray-400 mb-3 line-clamp-2">{creator.description}</p>

            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-white">{creator.followers} <span className="text-gray-500 font-normal">Fans</span></span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onPlayVideo(creator.videoUrl);
                }}
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <Play className="w-4 h-4 text-black fill-current ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
