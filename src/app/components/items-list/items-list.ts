import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SportProduct } from '../../shared/models/sport-product.model';
import { ItemCard } from '../item-card/item-card';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, ItemCard],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css']
})
export class ItemsList {
  products: SportProduct[] = [
    {
      id: 1,
      name: 'Футбольний м\'яч',
      category: 'Футбол',
      price: 799,
      brand: 'Nike',
      description: 'Професійний футбольний м\'яч',
      imageUrl: 'https://assetmanagerpim-res.cloudinary.com/images/w_600/q_90/0f1f176044004908a7ee879b69f7db66_9366/JD8021_00_plp_standard.WebP',
      rating: 4.5,
      inStock: true,
      isNew: true,      // Показувати "Новинка"
      discount: 0,      // Без знижки
      popular: true     // Популярний товар
    },
    {
      id: 2,
      name: 'Баскетбольний м\'яч',
      category: 'Баскетбол',
      price: 1299,
      brand: 'Spalding',
      description: 'Офіційний баскетбольний м\'яч NBA',
      imageUrl: 'https://i.terrasport.ua/2024/11_05/15_15/u_files_store_1_3456486.jpg',
      rating: 4.8,
      inStock: true,
      isNew: false,
      discount: 15,     // Знижка 15%
      popular: true
    },
    {
      id: 3,
      name: 'Тенісна ракетка',
      category: 'Теніс',
      price: 2499,
      brand: 'Wilson',
      description: 'Професійна тенісна ракетка для турнірів',
      imageUrl: 'https://m.sportmarket.ua/image/cache/catalog/i/cp/dm/3f571d33cf70ddb214a04d6b5c5c8bbb-800x800.jpg',
      rating: 4.7,
      inStock: false,
      isNew: true,
      discount: 0,
      popular: false
    },
    {
      id: 4,
      name: 'Бігові кросівки',
      category: 'Біг',
      price: 3599,
      brand: 'Adidas',
      description: 'Легкі бігові кросівки для марафонів',
      imageUrl: 'https://sportcity.ua/wa-data/public/shop/products/75/05/20575/images/231260/231260.750x0.jpg',
      rating: 4.9,
      inStock: true,
      isNew: false,
      discount: 25,     // Велика знижка
      popular: true
    },
    {
      id: 5,
      name: 'Гантелі 10 кг',
      category: 'Фітнес',
      price: 899,
      brand: 'Proxima',
      description: 'Набір гантелей для домашніх тренувань',
      imageUrl: 'https://images.prom.ua/2917882000_ganteli-10kg-2sht.jpg',
      rating: 4.3,
      inStock: true,
      isNew: false,
      discount: 10,
      popular: false
    },
    {
      id: 6,
      name: 'Плавки для плавання',
      category: 'Плавання',
      price: 599,
      brand: 'Speedo',
      description: 'Професійні плавки для змагань',
      imageUrl: 'https://joma.ua/media/cache/be/19/be1936106cc8ddb0547543a9b3083f4d.webp',
      rating: 4.6,
      inStock: false,
      isNew: false,
      discount: 0,
      popular: true
    }
  ];
}
