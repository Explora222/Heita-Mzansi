import { MessageCircle, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/heitamzansi', label: 'Facebook' },
  { icon: Twitter, href: 'https://twitter.com/heitamzansi', label: 'Twitter' },
  { icon: Instagram, href: 'https://instagram.com/heitamzansi', label: 'Instagram' },
  { icon: Youtube, href: 'https://youtube.com/heitamzansi', label: 'YouTube' }
];

const footerLinks = {
  browse: [
    { label: 'Home', href: '/' },
    { label: 'Local Content 🇿🇦', href: '/explore?filter=local' },
    { label: 'International 🌍', href: '/explore?filter=intl' },
    { label: 'Podcasts 🎙️', href: '/explore?filter=podcast' },
    { label: 'New Releases', href: '/explore?sort=new' }
  ],
  account: [
    { label: 'Sign In', href: '/login' },
    { label: 'My Profile', href: '/profile' },
    { label: 'Subscription Plans', href: '/subscription' },
    { label: 'My List', href: '/mylist' }
  ],
  support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact Us', href: '#contact' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Cookie Policy', href: '#' }
  ]
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-400 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-3xl font-black tracking-tighter text-[#4ade80]">HEITA MZANSI</span>
            </div>
            <p className="text-sm max-w-sm mb-6 leading-relaxed">
              Where Africa Meets the World. The ultimate premium streaming destination for world-class entertainment, 
              showcasing the best of South Africa and beyond.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a href="tel:+27123456789" className="flex items-center gap-3 text-sm hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                +27 12 345 6789
              </a>
              <a href="mailto:support@heitamzansi.co.za" className="flex items-center gap-3 text-sm hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                support@heitamzansi.co.za
              </a>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 shrink-0" />
                Johannesburg, South Africa
              </div>
            </div>

            {/* WhatsApp Support */}
            <a
              href="https://wa.me/27123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Support
            </a>
          </div>

          {/* Browse Links */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Browse</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.browse.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Account</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.account.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Support</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4 mb-8">
          <span className="text-sm text-gray-500 uppercase tracking-wider">Follow Us:</span>
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#4ade80] flex items-center justify-center transition-all hover:scale-110"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5 text-white" />
            </a>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-gray-500">
            &copy; {currentYear} Heita Mzansi. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Cookies</a>
          </div>
          <p className="text-gray-500">
            Designed By <span className="text-[#4ade80] font-medium">Shumani Monyai</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
