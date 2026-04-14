export interface Product {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  currentPrice: number;
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PriceUpdateNotification {
  id: string;
  productId: string;
  oldPrice: number;
  newPrice: number;
  timestamp: number;
}
