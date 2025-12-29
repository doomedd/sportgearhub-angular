import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe'; // Додаємо пайп
import { HoverHighlightDirective } from '../../shared/directives/hover-highlight.directive'; // Додаємо директиву
import { SportProduct } from '../../shared/models/sport-product.model';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule, RouterModule, TruncatePipe, HoverHighlightDirective], // Додаємо пайп та директиву
  templateUrl: './item-card.html',
  styleUrls: ['./item-card.css']
})
export class ItemCard {
  @Input() product!: SportProduct;
  @Output() selectItem = new EventEmitter<SportProduct>();
  
  onSelectItem() {
    console.log('Товар обрано:', this.product.name);
    this.selectItem.emit(this.product);
  }
}
