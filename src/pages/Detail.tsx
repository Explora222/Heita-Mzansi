import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Play, Plus, ThumbsUp, Share2, Info, Check } from 'lucide-react';
import { movies } from '../data/movies';
import { creators } from '../data/creators';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { collection, query, where, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Check if it's a creator or a movie
  const isCreator = id?.startsWith('creator-');
  const actualId = isCreator ? id.replace('creator-', '') : id;

  const movie = movies.find(m => m.id === actualId);
  const creator = creators.find(c => c.id === actualId);
  const content = movie || creator;

  const { user } = useAuth();

  const [inList, setInList] = useState(false);
  const [docId, setDocId] = useState<string | null>(null);
  const [isRated, setIsRated] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    const checkWatchlist = async () => {
      if (!user || !movie) return;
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
  }, [user, movie]);

  const handleToggleList = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!movie) return;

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

  const handleRate = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setIsRated(!isRated);
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: content?.name || content?.title,
          text: `Check out ${content?.name || content?.title} on Heita Mzansi!`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  if (!content) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Content not found</div>;
  }

  const isCreatorDetail = 'category' in content;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-black pb-20"
    >
      {/* Hero Section */}
      <div className="relative h-[70vh] w-full">
        <div className="absolute inset-0">
          <img
            src={isCreatorDetail ? content.cover : content.thumbnailUrl}
            alt={isCreatorDetail ? content.name : content.title}
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter">
              {isCreatorDetail ? content.name : content.title}
            </h1>

            {isCreatorDetail ? (
              <>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-300 font-medium mb-6">
                  <span className="text-green-400 font-bold">{content.followers} Fans</span>
                  <span className="border border-gray-500 px-1.5 rounded text-white">{content.category}</span>
                  <span className="border border-gray-500 px-1.5 rounded text-[10px]">HD</span>
                </div>

                <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                  {content.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <a
                    href={content.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-white hover:bg-gray-200 text-black px-8 py-3 rounded-md font-bold transition-colors"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Watch Content
                  </a>
                  <button onClick={handleShare} className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white">
                      <Share2 className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium">Share</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-300 font-medium mb-6">
                  <span className="text-green-400 font-bold">98% Match</span>
                  <span>{movie.year}</span>
                  <span className="border border-gray-500 px-1.5 rounded text-white">{movie.rating}</span>
                  <span>{movie.duration}</span>
                  <span className="border border-gray-500 px-1.5 rounded text-[10px]">HD</span>
                </div>

                <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                  {movie.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <Link
                    to={`/watch/${movie.id}`}
                    className="flex items-center gap-2 bg-white hover:bg-gray-200 text-black px-8 py-3 rounded-md font-bold transition-colors"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Play
                  </Link>
                  <button onClick={handleToggleList} className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white">
                      {inList ? <Check className="w-5 h-5 text-white" /> : <Plus className="w-5 h-5" />}
                    </div>
                    <span className="text-xs font-medium">My List</span>
                  </button>
                  <button onClick={handleRate} className={`flex flex-col items-center gap-1 transition-colors ${isRated ? 'text-[#4ade80]' : 'text-gray-400 hover:text-white'}`}>
                    <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors ${isRated ? 'border-[#4ade80] bg-[#4ade80]/10' : 'border-gray-400 hover:border-white'}`}>
                      <ThumbsUp className={`w-5 h-5 ${isRated ? 'fill-current' : ''}`} />
                    </div>
                    <span className="text-xs font-medium">{isRated ? 'Rated' : 'Rate'}</span>
                  </button>
                  <button onClick={handleShare} className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white">
                      <Share2 className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium">Share</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Info className="w-6 h-6 text-[#4ade80]" />
              <h2 className="text-2xl font-bold text-white">More Details</h2>
            </div>
            <div className="space-y-4 text-gray-300">
              {isCreatorDetail ? (
                <>
                  <p><span className="text-gray-500 w-24 inline-block">Category:</span> {content.category}</p>
                  <p><span className="text-gray-500 w-24 inline-block">Followers:</span> {content.followers}</p>
                  <p><span className="text-gray-500 w-24 inline-block">Origin:</span> {content.isLocal ? 'South Africa 🇿🇦' : 'International 🌍'}</p>
                </>
              ) : (
                <>
                  <p><span className="text-gray-500 w-24 inline-block">Cast:</span> {movie.cast.join(', ')}</p>
                  <p><span className="text-gray-500 w-24 inline-block">Genres:</span> {movie.genre}</p>
                  <p><span className="text-gray-500 w-24 inline-block">Origin:</span> {movie.isLocal ? 'South Africa 🇿🇦' : 'International 🌍'}</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
