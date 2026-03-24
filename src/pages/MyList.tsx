import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { movies, Movie } from '../data/movies';
import MovieCard from '../components/MovieCard';
import { motion } from 'motion/react';
import { Bookmark } from 'lucide-react';

export default function MyList() {
  const { user } = useAuth();
  const [savedMovies, setSavedMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWatchlist = async () => {
      if (!user) return;
      try {
        const q = query(collection(db, 'watchlist'), where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        const movieIds = querySnapshot.docs.map(doc => doc.data().movieId);
        
        const filtered = movies.filter(m => movieIds.includes(m.id));
        setSavedMovies(filtered);
      } catch (error) {
        console.error('Error fetching watchlist:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWatchlist();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-black pt-32 px-4 text-center text-white">
        <h1 className="text-3xl font-bold mb-4">Please sign in to view your list.</h1>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-black pt-32 pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Bookmark className="w-8 h-8 text-[#4ade80]" />
          <h1 className="text-4xl font-black text-white tracking-tight">My List</h1>
        </div>

        {loading ? (
          <div className="text-white">Loading...</div>
        ) : savedMovies.length === 0 ? (
          <div className="text-center py-20 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-300 mb-2">Your list is empty</h2>
            <p className="text-gray-500">Add shows and movies to your list to watch them later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {savedMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
