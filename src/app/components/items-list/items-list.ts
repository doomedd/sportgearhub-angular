import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SportProduct } from '../../shared/models/sport-product.model';
import { ItemCard } from '../item-card/item-card';
import { DataService } from '../../services/data.service'; // Імпорт сервісу

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCard],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css']
})
export class ItemsList implements OnInit {
  searchText: string = '';
  allProducts: SportProduct[] = []; // Тепер дані отримуємо з сервісу
  filteredProducts: SportProduct[] = [];
  
  // Інжектуємо сервіс через конструктор (Dependency Injection)
  constructor(private dataService: DataService) {}
  
  // Метод життєвого циклу - викликається після створення компонента
  ngOnInit(): void {
    // Отримуємо дані з сервісу
    this.allProducts = this.dataService.getProducts();
    this.filteredProducts = [...this.allProducts];
    
    console.log('✅ Дані отримані з сервісу. Кількість товарів:', this.allProducts.length);
    console.log('📦 Новинки:', this.dataService.getNewProducts().length, 'шт.');
    console.log('🔥 Популярні:', this.dataService.getPopularProducts().length, 'шт.');
    console.log('📊 В наявності:', this.dataService.getAvailableProducts().length, 'шт.');
  }
  
  // Геттер для відфільтрованих товарів
  get products(): SportProduct[] {
    if (!this.searchText.trim()) {
      return this.allProducts;
    }
    
    // Використовуємо метод пошуку з сервісу
    return this.dataService.searchProducts(this.searchText);
  }
  
  onItemSelected(selectedProduct: SportProduct) {
    console.log('🔵🔵🔵 ВИБРАНО ТОВАР (з батьківського компонента) 🔵🔵🔵');
    console.log('📦 Назва:', selectedProduct.name);
    console.log('💰 Ціна:', selectedProduct.price, 'грн');
    console.log('🏷️ Категорія:', selectedProduct.category);
    console.log('🏢 Бренд:', selectedProduct.brand);
    console.log('🎯 Рейтинг:', selectedProduct.rating, '/5');
    console.log('📦 В наявності:', selectedProduct.inStock ? '✅ Так' : '❌ Ні');
    console.log('🔵🔵🔵 КІНЕЦЬ ПОВІДОМЛЕННЯ 🔵🔵🔵');
    
    // Додатково: отримуємо деталі товару через сервіс
    const productDetails = this.dataService.getProductById(selectedProduct.id);
    if (productDetails) {
      console.log('📋 Деталі з сервісу:', productDetails);
    }
  }
  
  onViewDetails(product: SportProduct) {
    console.log('🟢🟢🟢 ПЕРЕГЛЯД ДЕТАЛЕЙ ТОВАРУ 🟢🟢🟢');
    console.log('========== ПОВНА ІНФОРМАЦІЯ ==========');
    console.log('🆔 ID:', product.id);
    console.log('📦 Назва:', product.name);
    console.log('🏷️ Категорія:', product.category);
    console.log('💰 Ціна:', product.price, 'грн');
    console.log('💸 Знижка:', product.discount, '%');
    console.log('🎯 Рейтинг:', product.rating, '/5');
    console.log('📊 Кількість:', product.quantity, 'шт.');
    console.log('📦 В наявності:', product.inStock ? '✅ Так' : '❌ Ні');
    console.log('🆕 Новий:', product.isNew ? '✅ Так' : '❌ Ні');
    console.log('🔥 Популярний:', product.popular ? '✅ Так' : '❌ Ні');
    console.log('🏢 Бренд:', product.brand);
    console.log('📝 Опис:', product.description);
    console.log('========== КІНЕЦЬ ІНФОРМАЦІЇ ==========');
    
    // Можна відкрити модальне вікно
    alert(`Деталі товару: ${product.name}\n\nКатегорія: ${product.category}\nЦіна: ${product.price} грн\nЗнижка: ${product.discount}%\nРейтинг: ${product.rating}/5`);
  }
}
