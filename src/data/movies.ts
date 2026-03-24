export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  genre: string;
  duration: string;
  year: number;
  rating: string;
  isLocal: boolean;
  cast: string[];
  type: 'movie' | 'series' | 'podcast';
}

export const movies: Movie[] = [
  {
    id: "1",
    title: "Blood & Water",
    description: "After crossing paths at a party, a Cape Town teen sets out to prove whether a private-school swimming star is her sister who was abducted at birth.",
    thumbnailUrl: "/assets/blood & water.jpg",
    videoUrl: "https://www.youtube.com/embed/2m0Cm2kMOBU",
    genre: "Drama",
    duration: "45m",
    year: 2020,
    rating: "16+",
    isLocal: true,
    cast: ["Ama Qamata", "Khosi Ngema", "Gail Mabalane"],
    type: "series"
  },
  {
    id: "2",
    title: "The Crown",
    description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
    thumbnailUrl: "/assets/the crown.jpg",
    videoUrl: "https://www.youtube.com/embed/Ej0vb8xhvbw",
    genre: "Drama",
    duration: "58m",
    year: 2016,
    rating: "16+",
    isLocal: false,
    cast: ["Claire Foy", "Olivia Colman", "Imelda Staunton"],
    type: "series"
  },
  {
    id: "3",
    title: "Gomora",
    description: "A story about inequality. It's about the rich and the poor and how fine the line between the two can be. It follows the lives of two families and how their worlds collide.",
    thumbnailUrl: "/assets/gomora.webp",
    videoUrl: "https://www.youtube.com/embed/_otju4Mg2vI",
    genre: "Telenovela",
    duration: "24m",
    year: 2020,
    rating: "13+",
    isLocal: true,
    cast: ["Katlego Danke", "Zolisa Xaluva", "Thembi Seete"],
    type: "series"
  },
  {
    id: "4",
    title: "Stranger Things",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    thumbnailUrl: "/assets/strabger things.webp",
    videoUrl: "https://www.youtube.com/embed/mnd7sFt5c3A",
    genre: "Sci-Fi",
    duration: "50m",
    year: 2016,
    rating: "16+",
    isLocal: false,
    cast: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder"],
    type: "series"
  },
  {
    id: "5",
    title: "Shaka Ilembe",
    description: "The story of the making of the iconic African king, Shaka Zulu, from his early childhood through to adulthood.",
    thumbnailUrl: "/assets/shaka.jpg",
    videoUrl: "https://www.youtube.com/embed/LqectnwhzL8",
    genre: "Historical Drama",
    duration: "52m",
    year: 2023,
    rating: "16+",
    isLocal: true,
    cast: ["Nomzamo Mbatha", "Lemogang Tsipa", "Thembinkosi Mthembu"],
    type: "series"
  },
  {
    id: "6",
    title: "Money Heist",
    description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.",
    thumbnailUrl: "/assets/money heist.webp",
    videoUrl: "https://www.youtube.com/embed/_InqQJRqGW4",
    genre: "Action",
    duration: "45m",
    year: 2017,
    rating: "18+",
    isLocal: false,
    cast: ["Úrsula Corberó", "Álvaro Morte", "Itziar Ituño"],
    type: "series"
  },
  {
    id: "7",
    title: "Tjovitjo",
    description: "A drama series that focuses on the lives of pantsula dancers, exploring their struggles, dreams, and the vibrant culture of South African townships.",
    thumbnailUrl: "/assets/tjovitjo.jpg",
    videoUrl: "https://www.youtube.com/embed/AhyjKkVvJho",
    genre: "Drama",
    duration: "48m",
    year: 2017,
    rating: "16+",
    isLocal: true,
    cast: ["Warren Masemola", "Lali Dangazele", "Rapulana Seiphemo"],
    type: "series"
  },
  {
    id: "8",
    title: "The Witcher",
    description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
    thumbnailUrl: "/assets/the witcher.jpg",
    videoUrl: "https://www.youtube.com/embed/ndl1W4ltcmg",
    genre: "Fantasy",
    duration: "60m",
    year: 2019,
    rating: "18+",
    isLocal: false,
    cast: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
    type: "series"
  },
  {
    id: "9",
    title: "Podcast and Chill with MacG",
    description: "South Africa's number one podcast. MacG and Sol Phenduka discuss the latest in pop culture, news, and interview prominent figures.",
    thumbnailUrl: "/assets/podcast & chill.jpg",
    videoUrl: "https://www.youtube.com/embed/2nzZJmNA87Q",
    genre: "Podcast",
    duration: "120m",
    year: 2024,
    rating: "18+",
    isLocal: true,
    cast: ["MacG", "Sol Phenduka", "Ghost Lady"],
    type: "podcast"
  },
  {
    id: "10",
    title: "The Penuel Show",
    description: "Deep, thought-provoking conversations about society, politics, and personal development with Penuel The Black Pen.",
    thumbnailUrl: "/assets/the penuel show.jpg",
    videoUrl: "https://www.youtube.com/embed/EGWzNSB6m4o",
    genre: "Podcast",
    duration: "90m",
    year: 2024,
    rating: "16+",
    isLocal: true,
    cast: ["Penuel Mlotshwa"],
    type: "podcast"
  },
  {
    id: "11",
    title: "Bonang & Friends",
    description: "Media mogul Bonang Matheba hosts intimate conversations with celebrities, entrepreneurs, and influencers about life, success, and everything in between.",
    thumbnailUrl: "/assets/bonang.jpeg",
    videoUrl: "https://www.youtube.com/embed/PI4IiD5exUk",
    genre: "Podcast",
    duration: "60m",
    year: 2024,
    rating: "13+",
    isLocal: true,
    cast: ["Bonang Matheba"],
    type: "podcast"
  },
  {
    id: "12",
    title: "Open Chats Podcast",
    description: "Candid and engaging conversations with South African celebrities, influencers, and personalities about their lives, careers, and everything in between.",
    thumbnailUrl: "/assets/open chats.jpg",
    videoUrl: "https://www.youtube.com/embed/kkRvhNDw-7w",
    genre: "Podcast",
    duration: "75m",
    year: 2024,
    rating: "16+",
    isLocal: true,
    cast: ["Open Chats Team"],
    type: "podcast"
  },
  {
    id: "15",
    title: "The L-tido Podcast",
    description: "Join L-tido for deep conversations with artists, musicians, and creatives from the South African hip-hop and entertainment industry.",
    thumbnailUrl: "/assets/l tido.jpg",
    videoUrl: "https://www.youtube.com/embed/VyVzRNGVnrs",
    genre: "Podcast",
    duration: "90m",
    year: 2024,
    rating: "16+",
    isLocal: true,
    cast: ["L-tido"],
    type: "podcast"
  },
  {
    id: "13",
    title: "The Joe Rogan Experience",
    description: "Long-form conversations with a wide range of guests including comedians, actors, musicians, MMA fighters, authors, and scientists.",
    thumbnailUrl: "/assets/joe.jpg",
    videoUrl: "https://www.youtube.com/embed/-nrkCLQ2l9Q",
    genre: "Podcast",
    duration: "180m",
    year: 2024,
    rating: "18+",
    isLocal: false,
    cast: ["Joe Rogan"],
    type: "podcast"
  },
  {
    id: "14",
    title: "Huberman Lab",
    description: "Neuroscientist Andrew Huberman discusses science and science-based tools for everyday life, covering topics like health, performance, and behavior.",
    thumbnailUrl: "/assets/lab.jpg",
    videoUrl: "https://www.youtube.com/embed/RECLTp_YxSU",
    genre: "Podcast",
    duration: "120m",
    year: 2024,
    rating: "13+",
    isLocal: false,
    cast: ["Andrew Huberman"],
    type: "podcast"
  }
];

export const heroMovie = movies[4]; // Shaka Ilembe
