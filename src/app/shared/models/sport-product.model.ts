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
  isNew: boolean;           // для *ngIf
  discount: number;         // для [ngStyle]
  popular: boolean;         // для [ngClass]
}
