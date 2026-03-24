import { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { movies } from '../data/movies';
import { motion } from 'motion/react';

export default function Watch() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === id);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    // Request fullscreen when component mounts
    const requestFullscreen = () => {
      const elem = containerRef.current;
      if (elem) {
        if (elem.requestFullscreen) {
          elem.requestFullscreen().catch(err => {
            console.log(`Fullscreen request failed: ${err}`);
          });
        } else if ('webkitRequestFullscreen' in elem) {
          elem.webkitRequestFullscreen();
        } else if ('mozRequestFullScreen' in elem) {
          elem.mozRequestFullScreen();
        } else if ('msRequestFullscreen' in elem) {
          elem.msRequestFullscreen();
        }
      }
    };

    // Small delay to ensure the component is rendered
    const timer = setTimeout(requestFullscreen, 500);
    return () => clearTimeout(timer);
  }, []);

  if (!movie) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Title not found</div>;
  }

  const getEmbedUrl = (url: string) => {
    try {
      if (url.includes('youtube.com/watch')) {
        const urlObj = new URL(url);
        const videoId = urlObj.searchParams.get('v');
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      }
      if (url.includes('youtu.be/')) {
        const videoId = url.split('youtu.be/')[1].split('?')[0];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      }
    } catch (e) {
      console.error("Invalid URL", e);
    }
    return url;
  };

  const isYouTube = movie.videoUrl.includes('youtube.com') || movie.videoUrl.includes('youtu.be');

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-black fixed inset-0 z-[100]"
    >
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 sm:top-8 sm:left-8 z-50 p-2 sm:p-3 bg-black/50 hover:bg-black/80 rounded-full text-white backdrop-blur-md transition-all"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      {isYouTube ? (
        <iframe
          ref={iframeRef}
          src={getEmbedUrl(movie.videoUrl)}
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
          className="w-full h-full bg-black border-none"
        />
      ) : (
        <video
          src={movie.videoUrl}
          autoPlay
          controls
          className="w-full h-full object-contain bg-black"
        />
      )}
    </motion.div>
  );
}
