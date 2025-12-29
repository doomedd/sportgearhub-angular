import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; // Додаємо RouterModule
import { SportProduct } from '../../shared/models/sport-product.model';
import { ItemCard } from '../item-card/item-card';
import { DataService } from '../../services/data.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCard, RouterModule], // Додаємо RouterModule
  templateUrl: './items-list.html',
  styleUrls: ['./item-list.css']
})
export class ItemsList implements OnInit {
  searchText: string = '';
  products$!: Observable<SportProduct[]>;
  isLoading: boolean = true;

  constructor(private dataService: DataService) {}
  
  ngOnInit(): void {
    console.log('🔄 ItemsList компонент ініціалізовано');
    
    this.products$ = this.dataService.getProductsReactive();
    this.isLoading = false;

    this.dataService.updateSearch(this.searchText);
  }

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
}
