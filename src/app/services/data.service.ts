import { Injectable } from '@angular/core';
import { SportProduct } from '../shared/models/sport-product.model';
import { Observable, BehaviorSubject, of, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private products: SportProduct[] = [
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

  // ЗАВДАННЯ 4: BehaviorSubject для зберігання та трансляції стану
  private productsSubject = new BehaviorSubject<SportProduct[]>(this.products);
  products$ = this.productsSubject.asObservable();

  // Subject для обробки пошуку
  private searchSubject = new Subject<string>();

  constructor() {
    // Налаштовуємо реактивний пошук з затримкою
    this.setupReactiveSearch();
  }

  // ЗАВДАННЯ 2: Метод повертає Observable<SportProduct[]> з of()
  getProducts(): Observable<SportProduct[]> {
    return of(this.products).pipe();
  }

  // Метод для отримання реактивних даних
  getProductsReactive(): Observable<SportProduct[]> {
    return this.products$;
  }

  // ЗАВДАННЯ 5: Фільтрація даних з оновленням BehaviorSubject
  filterProducts(searchText: string): void {
    console.log('🔍 Фільтрація за запитом:', searchText);
    
    if (!searchText.trim()) {
      this.productsSubject.next(this.products);
      return;
    }

    const searchLower = searchText.toLowerCase();
    const filtered = this.products.filter(product => 
      product.name.toLowerCase().includes(searchLower) ||
      product.category.toLowerCase().includes(searchLower) ||
      product.brand.toLowerCase().includes(searchLower) ||
      product.description.toLowerCase().includes(searchLower)
    );

    this.productsSubject.next(filtered);
  }

  // Налаштування реактивного пошуку з debounce
  private setupReactiveSearch(): void {
    this.searchSubject.pipe(
      debounceTime(300), // Затримка 300мс
      distinctUntilChanged() // Тільки якщо значення змінилось
    ).subscribe(searchText => {
      this.filterProducts(searchText);
    });
  }

  // Метод для оновлення пошукового запиту
  updateSearch(searchText: string): void {
    this.searchSubject.next(searchText);
  }

  // Інші методи без змін
  getProductById(id: number): Observable<SportProduct | undefined> {
    return of(this.products.find(product => product.id === id));
  }

  getNewProducts(): Observable<SportProduct[]> {
    return of(this.products.filter(product => product.isNew));
  }

  getPopularProducts(): Observable<SportProduct[]> {
    return of(this.products.filter(product => product.popular));
  }

  getAvailableProducts(): Observable<SportProduct[]> {
    return of(this.products.filter(product => product.inStock));
  }
}
