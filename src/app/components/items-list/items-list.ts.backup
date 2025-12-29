import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SportProduct } from '../../shared/models/sport-product.model';
import { ItemCard } from '../item-card/item-card';
import { DataService } from '../../services/data.service';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCard],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css']
})
export class ItemsList implements OnInit, OnDestroy {
  searchText: string = '';
  products: SportProduct[] = [];
  isLoading: boolean = true;
  
  private productsSubscription!: Subscription;

  constructor(private dataService: DataService) {}
  
  ngOnInit(): void {
    console.log('🔄 ItemsList компонент ініціалізовано');
    
    // ЗАВДАННЯ 2-3: Підписка на Observable з of()
    this.dataService.getProducts().subscribe({
      next: (products) => {
        console.log('✅ Отримано дані через Observable (of())');
        this.products = products;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('❌ Помилка отримання даних:', err);
        this.isLoading = false;
      },
      complete: () => {
        console.log('🏁 Observable завершено');
      }
    });

    // ЗАВДАННЯ 4-5: Підписка на BehaviorSubject для реактивних оновлень
    this.productsSubscription = this.dataService.getProductsReactive().subscribe({
      next: (products) => {
        console.log('⚡ Оновлення через BehaviorSubject. Товарів:', products.length);
        this.products = products;
      },
      error: (err) => {
        console.error('❌ Помилка BehaviorSubject:', err);
      }
    });
  }

  // ЗАВДАННЯ 5: Реактивний пошук з debounce
  onSearchChange(): void {
    console.log('🔍 Пошук змінено на:', this.searchText);
    this.dataService.updateSearch(this.searchText);
  }

  clearSearch(): void {
    this.searchText = '';
    this.dataService.updateSearch('');
  }

  onItemSelected(selectedProduct: SportProduct) {
    console.log('========== ВИБРАНО ТОВАР ==========');
    console.log('📦 Назва:', selectedProduct.name);
    console.log('💰 Ціна:', selectedProduct.price, 'грн');
    console.log('🏷️ Категорія:', selectedProduct.category);
    console.log('🏢 Бренд:', selectedProduct.brand);
    console.log('🎯 Рейтинг:', selectedProduct.rating, '/5');
    console.log('📦 В наявності:', selectedProduct.inStock ? '✅ Так' : '❌ Ні');
    console.log('📊 Кількість:', selectedProduct.quantity, 'шт.');
    console.log('====================================');
  }
  
  onViewDetails(product: SportProduct) {
    console.log('========== ДЕТАЛІ ТОВАРУ ==========');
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
    console.log('====================================');
  }

  // ЗАВДАННЯ 3: Відписка в ngOnDestroy
  ngOnDestroy(): void {
    console.log('🗑️ ItemsList компонент знищується, відписка від Observable');
    
    if (this.productsSubscription) {
      this.productsSubscription.unsubscribe();
      console.log('✅ Відписка від productsSubscription виконана');
    }
  }
}
