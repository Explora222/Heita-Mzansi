export interface Creator {
  id: string;
  name: string;
  category: string;
  image: string;
  cover: string;
  followers: string;
  description: string;
  videoUrl: string;
  isLocal: boolean;
}

export const creators: Creator[] = [
  {
    id: '1',
    name: 'Vanessa Padi',
    category: 'Lifestyle & Beauty',
    image: '/assets/Vanessa Padi.jpg',
    cover: '/assets/Vanessa Padi.jpg',
    followers: '850K',
    description: 'South African lifestyle and beauty content creator sharing her daily life, fashion hauls, and beauty tips.',
    videoUrl: 'https://www.youtube.com/embed/Baa7tvJsJI8',
    isLocal: true
  },
  {
    id: '2',
    name: 'Kay Yarms',
    category: 'Beauty & Makeup',
    image: '/assets/Kay Yarms.jpg',
    cover: '/assets/Kay Yarms.jpg',
    followers: '1.2M',
    description: 'Award-winning makeup artist and beauty influencer known for her flawless tutorials and product reviews.',
    videoUrl: 'https://www.youtube.com/embed/US-yhhd0GuE',
    isLocal: true
  },
  {
    id: '3',
    name: 'Sonwabile Dovii',
    category: 'Comedy & Entertainment',
    image: '/assets/sonwabile.jfif',
    cover: '/assets/sonwabile.jfif',
    followers: '306k',
    description: 'South African comedian and content creator known for hilarious skits and relatable content.',
    videoUrl: 'https://www.youtube.com/embed/1GSlA-rhkvE',
    isLocal: true
  },
  {
    id: '4',
    name: 'Andres Vidoza',
    category: 'Tech & Cinematography',
    image: '/assets/Andres vidoza.jfif',
    cover: '/assets/Andres vidoza.jfif',
    followers: '2.1M',
    description: 'Cinematic tech reviews, desk setups, and filmmaking tutorials with unparalleled visual quality.',
    videoUrl: 'https://www.youtube.com/embed/5jxi7jwK3jo',
    isLocal: false
  },
  {
    id: '5',
    name: 'Justin Tse',
    category: 'Tech & Lifestyle',
    image: '/assets/justin tse.jpg',
    cover: '/assets/justin tse.jpg',
    followers: '1.8M',
    description: 'Premium tech, lifestyle, and interior design content featuring the ultimate smart home setups.',
    videoUrl: 'https://www.youtube.com/embed/kl6uHA17XA4',
    isLocal: false
  },
  {
    id: '6',
    name: 'MrBeast',
    category: 'Entertainment & Challenges',
    image: '/assets/mr beast.webp',
    cover: '/assets/mr beast.webp',
    followers: '200M+',
    description: 'The biggest YouTuber in the world known for extreme challenges, massive giveaways, and philanthropy.',
    videoUrl: 'https://www.youtube.com/embed/JFtlf8RoPZY',
    isLocal: false
  },
  {
    id: '7',
    name: 'Kai Cenat',
    category: 'Gaming & IRL Streaming',
    image: '/assets/kai.webp',
    cover: '/assets/kai.webp',
    followers: '15M+',
    description: 'Top Twitch and YouTube streamer known for high-energy gaming, IRL streams, and entertaining content.',
    videoUrl: 'https://www.youtube.com/embed/09UJidh8hrY',
    isLocal: false
  },
  {
    id: '8',
    name: 'Casey Neistat',
    category: 'Vlogging & Filmmaking',
    image: '/assets/casey.jpg',
    cover: '/assets/casey.jpg',
    followers: '13M+',
    description: 'Pioneering vlogger and filmmaker known for his daily vlogs and innovative storytelling techniques.',
    videoUrl: 'https://www.youtube.com/embed/vRKayRN0QhU',
    isLocal: false
  },
  {
    id: '9',
    name: 'Cyan Boujee',
    category: 'Lifestyle & Beauty',
    image: '/assets/cyan boujee.jpg',
    cover: '/assets/cyan boujee.jpg',
    followers: '1.5M',
    description: 'South African influencer and entrepreneur known for her bold fashion, beauty content, and lifestyle vlogs.',
    videoUrl: 'https://www.youtube.com/embed/H02fJy9dOp4',
    isLocal: true
  },
  {
    id: '10',
    name: 'Mihlali Ndamase',
    category: 'Beauty & Lifestyle',
    image: '/assets/mihlali ndamase.webp',
    cover: '/assets/mihlali ndamase.webp',
    followers: '2.3M',
    description: 'Award-winning beauty influencer and entrepreneur sharing makeup tutorials, skincare routines, and lifestyle content.',
    videoUrl: 'https://www.youtube.com/embed/IRv14qoJquE',
    isLocal: true
  },
  {
    id: '11',
    name: 'Tumi Seeco',
    category: 'Gym & Entertainment',
    image: '/assets/tumi.png',
    cover: '/assets/tumi.png',
    followers: '890K',
    description: 'South African gym enthusiast and content creator known for witty observations and relatable comedy skits.',
    videoUrl: 'https://www.youtube.com/embed/t9yUyhyFAKU',
    isLocal: true
  }
];
