import { motion } from 'motion/react';
import { Monitor, Download, Wifi, Zap, Shield, Headphones } from 'lucide-react';

const features = [
  {
    icon: Monitor,
    title: '4K Ultra HD Quality',
    description: 'Experience content in stunning 4K resolution with HDR support for the best visual quality.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Headphones,
    title: 'Dolby Atmos Sound',
    description: 'Immersive 3D audio that puts you inside the action with crystal-clear sound.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Download,
    title: 'Offline Downloads',
    description: 'Download your favorites and watch anywhere, even without an internet connection.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Wifi,
    title: 'Stream Anywhere',
    description: 'Watch on any device - phone, tablet, laptop, or TV. Your content goes where you go.',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'No buffering, no waiting. Our CDN ensures instant playback in the highest quality.',
    color: 'from-yellow-500 to-amber-500'
  },
  {
    icon: Shield,
    title: 'Secure & Safe',
    description: 'Your data is protected with enterprise-grade security and encryption.',
    color: 'from-indigo-500 to-violet-500'
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-zinc-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] to-green-400">
              Heita Mzansi
            </span>
            ?
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Premium features that make your streaming experience unforgettable.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-white/20 transition-all duration-300"
            >
              {/* Gradient Glow on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
              
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-4">Ready to experience premium streaming?</p>
          <a
            href="/subscription"
            className="inline-flex items-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-black px-8 py-4 rounded-lg font-bold transition-all hover:scale-105 shadow-lg shadow-[#4ade80]/25"
          >
            Start Your Free Trial
          </a>
        </motion.div>
      </div>
    </section>
  );
}
