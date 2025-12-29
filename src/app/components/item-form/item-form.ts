import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';
import { SportProduct } from '../../shared/models/sport-product.model';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './item-form.html',
  styleUrls: ['./item-form.css']
})
export class ItemForm implements OnInit {
  itemForm!: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;
  errorMessage = '';
  lastAddedId: number | null = null; // Додаємо для відстеження ID

  categories = ['Футбол', 'Баскетбол', 'Теніс', 'Біг', 'Фітнес', 'Плавання', 'Велоспорт', 'Гірські лижі'];
  brands = ['Nike', 'Adidas', 'Puma', 'Reebok', 'Under Armour', 'Wilson', 'Spalding', 'Speedo'];

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.itemForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      category: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(1), Validators.max(100000)]],
      brand: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      imageUrl: ['', [Validators.required, Validators.pattern('https?://.+')]],
      rating: [4.0, [Validators.required, Validators.min(0), Validators.max(5)]],
      inStock: [true],
      isNew: [false],
      discount: [0, [Validators.min(0), Validators.max(100)]],
      popular: [false],
      quantity: [1, [Validators.required, Validators.min(0), Validators.max(1000)]]
    });
  }

  onSubmit(): void {
    if (this.itemForm.invalid) {
      this.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;
    this.errorMessage = '';
    this.lastAddedId = null;

    const formData = this.itemForm.value;
    
    // Створюємо новий товар
    const newProduct: SportProduct = {
      id: 0, // ID буде згенеровано в сервісі
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      brand: formData.brand,
      description: formData.description,
      imageUrl: formData.imageUrl,
      rating: Number(formData.rating),
      inStock: formData.inStock,
      isNew: formData.isNew,
      discount: Number(formData.discount),
      popular: formData.popular,
      quantity: Number(formData.quantity),
      createdAt: new Date()
    };

    console.log('🔄 Спробуємо додати товар:', newProduct);
    
    // Виклик сервісу для додавання
    this.dataService.addProduct(newProduct).subscribe({
      next: (addedProduct) => {
        console.log('✅ Товар успішно додано:', addedProduct);
        this.submitSuccess = true;
        this.lastAddedId = addedProduct.id; // Зберігаємо ID доданого товару
        this.itemForm.reset();
        this.initForm(); // Скидаємо до початкових значень
        
        // Оновлюємо повідомлення про успіх
        this.errorMessage = `Товар "${addedProduct.name}" успішно додано! ID: ${addedProduct.id}`;
        
        // НЕ перенаправляємо автоматично - залишаємо на формі
        // Користувач може додати ще один товар або перейти до списку вручну
      },
      error: (error) => {
        console.error('❌ Помилка при додаванні товару:', error);
        this.submitError = true;
        this.errorMessage = 'Сталася помилка при додаванні товару. Спробуйте ще раз.';
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }

  private markAllAsTouched(): void {
    Object.values(this.itemForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  // Новий метод для переходу до деталей доданого товару
  goToAddedItem(): void {
    if (this.lastAddedId) {
      this.router.navigate(['/items', this.lastAddedId]);
    }
  }

  // Новий метод для додавання ще одного товару
  addAnother(): void {
    this.submitSuccess = false;
    this.lastAddedId = null;
    this.errorMessage = '';
    this.itemForm.reset();
    this.initForm();
  }

  onCancel(): void {
    if (this.itemForm.dirty) {
      if (confirm('У вас є незбережені зміни. Ви впевнені, що хочете скасувати?')) {
        this.router.navigate(['/items']);
      }
    } else {
      this.router.navigate(['/items']);
    }
  }

  // Геттери для зручного доступу до контролів
  get name() { return this.itemForm.get('name'); }
  get category() { return this.itemForm.get('category'); }
  get price() { return this.itemForm.get('price'); }
  get brand() { return this.itemForm.get('brand'); }
  get description() { return this.itemForm.get('description'); }
  get imageUrl() { return this.itemForm.get('imageUrl'); }
  get rating() { return this.itemForm.get('rating'); }
  get discount() { return this.itemForm.get('discount'); }
  get quantity() { return this.itemForm.get('quantity'); }
}
