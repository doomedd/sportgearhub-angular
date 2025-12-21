import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SportProduct } from '../../shared/models/sport-product.model';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-card.html',
  styleUrls: ['./item-card.css']
})
export class ItemCard {
  @Input() product!: SportProduct;
  @Output() selectItem = new EventEmitter<SportProduct>();
  @Output() viewDetails = new EventEmitter<SportProduct>();
  
  onViewDetails(event: Event) {
    event.stopPropagation();
    console.log('Клік на деталі товару:', this.product.name);
    this.viewDetails.emit(this.product);
  }
  
  onSelectItem() {
    console.log('Товар обрано:', this.product.name);
    this.selectItem.emit(this.product);
  }
}
