export interface SportProduct {
  id: number;
  name: string;
  category: string;
  price: number;
  brand: string;
  description: string;
  imageUrl: string;
  rating: number;
  inStock: boolean;
  isNew: boolean;
  discount: number;
  popular: boolean;
  quantity: number;
  createdAt?: Date; // Додамо для демонстрації
}
