import React, { useState, useEffect } from 'react';
import { Play, Plus, Info, Check } from 'lucide-react';
import { Movie } from '../data/movies';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { collection, query, where, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

interface MovieCardProps {
  movie: Movie;
  key?: string | number;
  onPlayVideo?: (url: string) => void;
}

export default function MovieCard({ movie, onPlayVideo }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [inList, setInList] = useState(false);
  const [docId, setDocId] = useState<string | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const checkWatchlist = async () => {
      if (!user) return;
      const q = query(
        collection(db, 'watchlist'),
        where('userId', '==', user.uid),
        where('movieId', '==', movie.id)
      );
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        setInList(true);
        setDocId(querySnapshot.docs[0].id);
      }
    };
    checkWatchlist();
  }, [user, movie.id]);

  const handleToggleList = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      if (inList && docId) {
        await deleteDoc(doc(db, 'watchlist', docId));
        setInList(false);
        setDocId(null);
      } else {
        const docRef = await addDoc(collection(db, 'watchlist'), {
          userId: user.uid,
          movieId: movie.id,
          addedAt: new Date().toISOString()
        });
        setInList(true);
        setDocId(docRef.id);
      }
    } catch (error) {
      console.error('Error toggling watchlist:', error);
    }
  };

  const handlePlayVideo = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onPlayVideo) {
      onPlayVideo(movie.videoUrl);
    } else {
      navigate(`/watch/${movie.id}`);
    }
  };

  return (
    <motion.div
      className="relative rounded-lg overflow-hidden cursor-pointer group bg-zinc-900 aspect-video shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.05, zIndex: 50 }}
      transition={{ duration: 0.3 }}
      onClick={() => navigate(`/detail/${movie.id}`)}
    >
      <img
        src={movie.thumbnailUrl}
        alt={movie.title}
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />

      {/* Hover Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
        <h3 className="text-white font-bold text-lg mb-2 truncate">{movie.title}</h3>

        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={handlePlayVideo}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <Play className="w-4 h-4 text-black fill-current ml-0.5" />
          </button>
          <button
            onClick={handleToggleList}
            className="w-8 h-8 bg-zinc-800/80 border border-white/20 rounded-full flex items-center justify-center hover:border-white transition-colors"
          >
            {inList ? <Check className="w-4 h-4 text-white" /> : <Plus className="w-4 h-4 text-white" />}
          </button>
          <Link
            to={`/detail/${movie.id}`}
            className="w-8 h-8 bg-zinc-800/80 border border-white/20 rounded-full flex items-center justify-center hover:border-white transition-colors ml-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Info className="w-4 h-4 text-white" />
          </Link>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-300 font-medium">
          <span className="text-green-400 font-bold">98% Match</span>
          <span className="border border-gray-500 px-1 rounded">{movie.rating}</span>
          <span>{movie.duration}</span>
          <span className="border border-gray-500 px-1 rounded text-[10px]">HD</span>
        </div>

        <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
          <span>{movie.genre}</span>
          {movie.isLocal && <span title="South African Content">🇿🇦</span>}
        </div>
      </div>
    </motion.div>
  );
}
