import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
  { path: 'menu', loadComponent: () => import('./pages/menu/menu').then(m => m.MenuComponent) },
  { path: 'sobre', loadComponent: () => import('./pages/about/about').then(m => m.AboutComponent) },
  { path: '**', redirectTo: '' }
];
