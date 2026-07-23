export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;

  switchType: string;
  connectivity: string;
  size: string;

  rgb: boolean;
  hotSwap: boolean;
  stock: boolean;

  price: number;
  originalPrice?: number;

  image: string;

  rating: number;
}