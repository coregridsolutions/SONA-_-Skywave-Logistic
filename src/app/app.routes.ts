import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'about', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'services', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'fulfillment', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'customs-clearance', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'ecommerce', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'b2b', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'same-day-delivery', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'why-skywave', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'location', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'faq', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'contact', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: '**', redirectTo: '' }
];
