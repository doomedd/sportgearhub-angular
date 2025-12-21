import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { ItemsList } from '../items-list/items-list';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    Header,
    Footer,
    ItemsList
  ],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class LayoutComponent {
}
