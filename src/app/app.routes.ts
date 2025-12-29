import { Routes } from '@angular/router';
import { ItemsList } from './components/items-list/items-list';
import { ItemDetails } from './components/item-details/item-details';
import { ItemForm } from './components/item-form/item-form';
import { LayoutComponent } from './components/layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'items',
        pathMatch: 'full'
      },
      {
        path: 'items',
        component: ItemsList
      },
      {
        path: 'items/new', // ЦЕ ПОВИННО БУТИ ДО :id!
        component: ItemForm
      },
      {
        path: 'items/:id',
        component: ItemDetails
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/items'
  }
];
