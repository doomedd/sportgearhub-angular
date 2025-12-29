import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { SportProduct } from '../../shared/models/sport-product.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item-details.html',
  styleUrls: ['./item-details.css']
})
export class ItemDetails implements OnInit {
  productId: number = 0;
  product$!: Observable<SportProduct | undefined>;
  loading: boolean = true;
  isInvalidId: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const idParam = params['id'];
      
      // Перевіряємо чи ID це число
      if (idParam === 'new') {
        this.isInvalidId = true;
        this.loading = false;
        return;
      }
      
      this.productId = +idParam; // Конвертуємо в число
      
      if (isNaN(this.productId) || this.productId <= 0) {
        this.isInvalidId = true;
        this.loading = false;
        return;
      }
      
      this.product$ = this.dataService.getProductById(this.productId);
      this.loading = false;
    });
  }
}
