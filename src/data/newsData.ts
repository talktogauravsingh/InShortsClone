  export interface NewsItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  url: string;
  date: string;
  author: string;
}

export const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'SpaceX Successfully Launches Starship',
    description: 'SpaceX has successfully launched its massive Starship rocket from Texas. The vehicle achieved orbit and completed its mission objectives before splashing down in the Pacific Ocean.',
    imageUrl: 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    url: 'https://www.spacex.com/',
    date: '25 Jan 2026',
    author: 'Space Reporter',
  },
  {
    id: '2',
    title: 'New AI Model Predicts Weather with 99% Accuracy',
    description: 'A groundbreaking AI model developed by global researchers can now predict local weather patterns with unprecedented accuracy, revolutionizing agriculture and disaster management.',
    imageUrl: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    url: 'https://openai.com/',
    date: '24 Jan 2026',
    author: 'Tech Daily',
  },
  {
    id: '3',
    title: 'Global Coffee Shortage Looms as Climates Shift',
    description: 'Coffee lovers may face higher prices as major coffee-producing regions struggle with shifting climate patterns, affecting crop yields significantly this year.',
    imageUrl: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    url: 'https://coffee.com/',
    date: '23 Jan 2026',
    author: 'Food & Bev',
  },
  {
    id: '4',
    title: 'Electric Vehicles Surpass Gas Cars in Sales',
    description: 'For the first time in history, electric vehicle sales have surpassed internal combustion engine vehicles in major markets, signaling a rapid shift in the automotive industry.',
    imageUrl: 'https://images.pexels.com/photos/2526128/pexels-photo-2526128.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    url: 'https://tesla.com/',
    date: '22 Jan 2026',
    author: 'Auto Week',
  },
  {
    id: '5',
    title: 'Ancient City Discovered in the Amazon',
    description: 'Archaeologists have used LiDAR technology to uncover a massive network of ancient cities in the Amazon rainforest, challenging previous notions of pre-Columbian civilizations.',
    imageUrl: 'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    url: 'https://natgeo.com/',
    date: '21 Jan 2026',
    author: 'History Channel',
  },
];
