import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Bell, User, LogOut, Menu, X } from 'lucide-react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if (q) {
      setSearchQuery(q);
      setIsSearchOpen(true);
    } else if (location.pathname !== '/explore') {
      setSearchQuery('');
      setIsSearchOpen(false);
    }
  }, [location]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-black/50' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="text-2xl sm:text-3xl font-black tracking-tighter text-[#4ade80]">HEITA MZANSI</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <Link to="/explore" className="hover:text-white transition-colors">Explore</Link>
              <Link to="/explore?filter=local" className="hover:text-white transition-colors">Local 🇿🇦</Link>
              <Link to="/explore?filter=podcast" className="hover:text-white transition-colors">Podcasts 🎙️</Link>
              <Link to="/creators" className="hover:text-white transition-colors">Creators</Link>
              <Link to="/mylist" className="hover:text-white transition-colors">My List</Link>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 text-gray-300">
            <form onSubmit={handleSearch} className={`flex items-center transition-all duration-300 ${isSearchOpen ? 'bg-black/90 md:bg-black/50 border border-white/20 rounded-full px-3 py-1 absolute top-20 left-4 right-4 md:static md:w-auto' : ''}`}>
              <button type="button" onClick={() => setIsSearchOpen(!isSearchOpen)} className="hover:text-white transition-colors p-1">
                <Search className="w-5 h-5" />
              </button>
              {isSearchOpen && (
                <input
                  type="text"
                  autoFocus
                  placeholder="Titles, people, genres"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-none text-sm text-white w-full md:w-48 ml-2 placeholder-gray-400 py-2 md:py-0"
                />
              )}
            </form>
            <button className="hover:text-white transition-colors hidden sm:block">
              <Bell className="w-5 h-5" />
            </button>
            
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/subscription" className="hidden sm:block text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded border border-white/10 transition-colors">
                  Upgrade
                </Link>
                <div className="relative group">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#4ade80] to-green-500 overflow-hidden cursor-pointer border border-white/20">
                    {user.photoURL && <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}
                  </div>
                  <div className="absolute right-0 mt-2 w-48 bg-black/95 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                    <div className="p-4 border-b border-white/10">
                      <p className="text-sm font-medium text-white truncate">{user.displayName || 'User'}</p>
                      <p className="text-xs text-gray-400 truncate">{user.email}</p>
                    </div>
                    <div className="p-2">
                      <button onClick={handleLogout} className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-md transition-colors">
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="bg-[#4ade80] hover:bg-[#16a34a] text-black px-4 py-1.5 sm:px-5 sm:py-2 rounded text-sm sm:text-base font-medium transition-colors">
                Sign In
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-1 hover:text-white transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10">
          <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-white hover:bg-white/10 rounded-md">Home</Link>
            <Link to="/explore" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-white hover:bg-white/10 rounded-md">Explore</Link>
            <Link to="/explore?filter=local" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-white hover:bg-white/10 rounded-md">Local 🇿🇦</Link>
            <Link to="/explore?filter=podcast" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-white hover:bg-white/10 rounded-md">Podcasts 🎙️</Link>
            <Link to="/creators" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-white hover:bg-white/10 rounded-md">Creators</Link>
            <Link to="/mylist" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-white hover:bg-white/10 rounded-md">My List</Link>
            {user && (
              <Link to="/subscription" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-[#4ade80] hover:bg-white/10 rounded-md">Upgrade Subscription</Link>
            )}
          </div>
        </div>
      )}
    </motion.nav>
  );
}
