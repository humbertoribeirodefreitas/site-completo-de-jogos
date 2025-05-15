export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  storageType: 'usb' | 'hdd';
  capacity: string;
  gameCount: number;
  featured?: boolean;
  platform?: string[];
  genres?: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type Platform = 'PC' | 'PlayStation' | 'Xbox' | 'Nintendo';
export type Genre = 'Action' | 'Adventure' | 'RPG' | 'FPS' | 'Strategy' | 'Sports' | 'Racing' | 'Fighting';