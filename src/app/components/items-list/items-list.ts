import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';  // Для [(ngModel)]
import { SportProduct } from '../../shared/models/sport-product.model';
import { ItemCard } from '../item-card/item-card';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCard],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css']
})
export class ItemsList {
  searchText: string = '';
  
  // Оригінальний масив товарів
  allProducts: SportProduct[] = [
    {
      id: 1,
      name: 'Футбольний м\'яч',
      category: 'Футбол',
      price: 799,
      brand: 'Nike',
      description: 'Професійний футбольний м\'яч для матчів',
      imageUrl: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&h=300&fit=crop',
      rating: 4.5,
      inStock: true,
      isNew: true,
      discount: 0,
      popular: true,
      quantity: 15
    },
    {
      id: 2,
      name: 'Баскетбольний м\'яч',
      category: 'Баскетбол',
      price: 1299,
      brand: 'Spalding',
      description: 'Офіційний баскетбольний м\'яч NBA',
      imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop',
      rating: 4.8,
      inStock: true,
      isNew: false,
      discount: 15,
      popular: true,
      quantity: 8
    },
    {
      id: 3,
      name: 'Тенісна ракетка',
      category: 'Теніс',
      price: 2499,
      brand: 'Wilson',
      description: 'Професійна тенісна ракетка для турнірів',
      imageUrl: 'https://images.unsplash.com/photo-1595435934247-5d33b7eac3c1?w=400&h=300&fit=crop',
      rating: 4.7,
      inStock: false,
      isNew: true,
      discount: 0,
      popular: false,
      quantity: 0
    },
    {
      id: 4,
      name: 'Бігові кросівки',
      category: 'Біг',
      price: 3599,
      brand: 'Adidas',
      description: 'Легкі бігові кросівки для марафонів',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
      rating: 4.9,
      inStock: true,
      isNew: false,
      discount: 25,
      popular: true,
      quantity: 12
    },
    {
      id: 5,
      name: 'Гантелі 10 кг',
      category: 'Фітнес',
      price: 899,
      brand: 'Proxima',
      description: 'Набір гантелей для домашніх тренувань',
      imageUrl: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop',
      rating: 4.3,
      inStock: true,
      isNew: false,
      discount: 10,
      popular: false,
      quantity: 20
    },
    {
      id: 6,
      name: 'Плавки для плавання',
      category: 'Плавання',
      price: 599,
      brand: 'Speedo',
      description: 'Професійні плавки для змагань',
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      rating: 4.6,
      inStock: false,
      isNew: false,
      discount: 0,
      popular: true,
      quantity: 0
    }
  ];
  
  // Відфільтрований масив товарів для відображення
  get products(): SportProduct[] {
    if (!this.searchText.trim()) {
      return this.allProducts;
    }
    
    const searchLower = this.searchText.toLowerCase();
    return this.allProducts.filter(product => 
      product.name.toLowerCase().includes(searchLower) ||
      product.category.toLowerCase().includes(searchLower) ||
      product.brand.toLowerCase().includes(searchLower) ||
      product.description.toLowerCase().includes(searchLower)
    );
  }
  
  // Обробник події вибору товару
  onItemSelected(selectedProduct: SportProduct) {
    console.log('=== ВИБРАНО ТОВАР (з батьківського компонента) ===');
    console.log('Назва:', selectedProduct.name);
    console.log('Ціна:', selectedProduct.price, 'грн');
    console.log('Категорія:', selectedProduct.category);
    console.log('Бренд:', selectedProduct.brand);
    console.log('===============================');
    
    // Тут можна додати додаткову логіку, наприклад:
    // - виділення вибраного товару
    // - додавання до кошика
    // - перехід на детальну сторінку
  }
  
  // Обробник події перегляду деталей
  onViewDetails(product: SportProduct) {
    console.log('=== ПЕРЕГЛЯД ДЕТАЛЕЙ ===');
    console.log('Деталі товару:', product);
    console.log('Повна інформація:');
    console.log('- ID:', product.id);
    console.log('- Назва:', product.name);
    console.log('- Категорія:', product.category);
    console.log('- Ціна:', product.price, 'грн');
    console.log('- Знижка:', product.discount, '%');
    console.log('- Рейтинг:', product.rating);
    console.log('- Кількість:', product.quantity, 'шт.');
    console.log('- В наявності:', product.inStock ? 'Так' : 'Ні');
    console.log('- Новий:', product.isNew ? 'Так' : 'Ні');
    console.log('- Популярний:', product.popular ? 'Так' : 'Ні');
    console.log('========================');
    
    // Можна відкрити модальне вікно з деталями
    // або перейти на окрему сторінку
  }
}
