import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Thabo Mokoena',
    role: 'Film Enthusiast',
    location: 'Johannesburg',
    image: '/assets/tumi.png',
    content: 'Finally, a platform that celebrates our stories! Shaka Ilembe in 4K was breathtaking. This is Netflix quality with authentic Mzansi content.',
    rating: 5
  },
  {
    name: 'Sarah Van Der Merwe',
    role: 'Content Creator',
    location: 'Cape Town',
    image: 'https://i.pravatar.cc/150?u=sarah',
    content: 'As a creator, I love supporting local talent. The creator section is incredible - Vanessa Padi and Kay Yarms keep me inspired daily!',
    rating: 5
  },
  {
    name: 'Michael Naidoo',
    role: 'Tech Professional',
    location: 'Durban',
    image: 'https://i.pravatar.cc/150?u=michael',
    content: 'The app is buttery smooth. Downloads work perfectly for my commute, and the 4K quality is unmatched. Worth every cent of the subscription.',
    rating: 5
  },
  {
    name: 'Nomsa Dlamini',
    role: 'Student',
    location: 'Pretoria',
    image: '/assets/cyan boujee.avif',
    content: 'The Mobile plan is perfect for students! I can watch Blood & Water on my phone during breaks. Best R49 I spend every month.',
    rating: 5
  },
  {
    name: 'James Botha',
    role: 'Podcast Addict',
    location: 'Stellenbosch',
    image: 'https://i.pravatar.cc/150?u=james',
    content: 'MacG, Penuel, Bonang - all my favorite podcasts in one place! The audio quality is crisp and I love the video versions too.',
    rating: 5
  },
  {
    name: 'Prieshan Nair',
    role: 'Family Man',
    location: 'Sandton',
    image: 'https://i.pravatar.cc/150?u=prieshan',
    content: 'My whole family is hooked! Kids love the local content, I enjoy the international series, and my wife is obsessed with the podcasts. Something for everyone!',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#4ade80]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#4ade80]/10 border border-[#4ade80]/30 px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 text-[#4ade80] fill-[#4ade80]" />
            <span className="text-[#4ade80] text-sm font-bold uppercase tracking-wider">
              Loved by 50,000+ Subscribers
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            What Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] to-green-400">
              Community Says
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what Mzansi is saying about Heita Mzansi.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-[#4ade80]/30 transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#4ade80]/20 group-hover:text-[#4ade80]/40 transition-colors" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#4ade80]/30"
                  loading="lazy"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">
                    {testimonial.role} • {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-white/10"
        >
          {[
            { value: '50K+', label: 'Active Subscribers' },
            { value: '500+', label: 'Hours of Content' },
            { value: '4.9/5', label: 'Average Rating' },
            { value: '99.9%', label: 'Uptime' }
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] to-green-400 mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
