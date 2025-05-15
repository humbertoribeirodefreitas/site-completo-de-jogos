import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Ultimate Gaming USB Drive',
    description: 'Our premium USB drive packed with 50+ top-rated games including the latest AAA titles. Perfect for gaming on the go without requiring internet access.',
    price: 99.99,
    image: 'https://images.pexels.com/photos/7887800/pexels-photo-7887800.jpeg',
    storageType: 'usb',
    capacity: '256GB',
    gameCount: 50,
    featured: true,
    platform: ['PC'],
    genres: ['Action', 'Adventure', 'RPG', 'FPS']
  },
  {
    id: '2',
    name: 'PlayStation Classics Collection HDD',
    description: 'External hard drive preloaded with 100+ classic PlayStation titles from PS1 to PS4. Plug and play with your console for instant nostalgia.',
    price: 149.99,
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
    storageType: 'hdd',
    capacity: '1TB',
    gameCount: 100,
    featured: true,
    platform: ['PlayStation'],
    genres: ['Action', 'Adventure', 'RPG']
  },
  {
    id: '3',
    name: 'Xbox Game Library HDD',
    description: 'Complete collection of Xbox fan favorites on a high-speed external hard drive. Compatible with Xbox One and Xbox Series X/S.',
    price: 179.99,
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
    storageType: 'hdd',
    capacity: '2TB',
    gameCount: 120,
    platform: ['Xbox'],
    genres: ['Action', 'Sports', 'Racing', 'FPS']
  },
  {
    id: '4',
    name: 'Indie Games USB Collection',
    description: 'Curated collection of award-winning indie games from recent years. Discover hidden gems and critically acclaimed titles.',
    price: 69.99,
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
    storageType: 'usb',
    capacity: '128GB',
    gameCount: 30,
    platform: ['PC'],
    genres: ['Adventure', 'Strategy', 'RPG']
  },
  {
    id: '5',
    name: 'Retro Gaming USB Drive',
    description: 'Travel back in time with this collection of classic retro games from the 80s and 90s, including emulators to play them on modern systems.',
    price: 59.99,
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
    storageType: 'usb',
    capacity: '64GB',
    gameCount: 200,
    platform: ['PC'],
    genres: ['Action', 'Adventure', 'Fighting']
  },
  {
    id: '6',
    name: 'Nintendo Classics HDD',
    description: 'Massive collection of Nintendo games spanning multiple generations, from NES classics to modern titles.',
    price: 129.99,
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
    storageType: 'hdd',
    capacity: '1TB',
    gameCount: 150,
    platform: ['Nintendo'],
    genres: ['Adventure', 'Action', 'RPG']
  },
  {
    id: '7',
    name: 'Strategy Games USB Collection',
    description: 'The ultimate collection for strategy enthusiasts, featuring RTS, turn-based, and 4X games that will test your tactical thinking.',
    price: 79.99,
    image: 'https://images.pexels.com/photos/7887800/pexels-photo-7887800.jpeg',
    storageType: 'usb',
    capacity: '128GB',
    gameCount: 25,
    platform: ['PC'],
    genres: ['Strategy']
  },
  {
    id: '8',
    name: 'Gaming Essentials HDD Bundle',
    description: 'Our most comprehensive gaming package with 300+ games across all genres. The perfect starter kit for serious gamers.',
    price: 249.99,
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
    storageType: 'hdd',
    capacity: '4TB',
    gameCount: 300,
    featured: true,
    platform: ['PC', 'PlayStation', 'Xbox'],
    genres: ['Action', 'Adventure', 'RPG', 'FPS', 'Strategy', 'Sports', 'Racing', 'Fighting']
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured === true);
};

export const getProductsByType = (type: 'usb' | 'hdd'): Product[] => {
  return products.filter(product => product.storageType === type);
};

export const getProductsByPlatform = (platform: string): Product[] => {
  return products.filter(product => product.platform?.includes(platform));
};

export const getProductsByGenre = (genre: string): Product[] => {
  return products.filter(product => product.genres?.includes(genre));
};