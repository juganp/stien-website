import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
  },
  { path: 'products', redirectTo: 'catalogue' },
  {
    path: 'catalogue',
    loadComponent: () => import('./features/catalogue/catalogue.component').then(m => m.CatalogueComponent),
  },
  {
    path: 'catalogue/:id',
    loadComponent: () => import('./features/product/product.component').then(m => m.ProductComponent),
  },
  {
    path: 'enquiry',
    loadComponent: () => import('./features/enquiry/enquiry.component').then(m => m.EnquiryComponent),
  },
  {
    path: 'custom-glassware',
    loadComponent: () =>
      import('./features/custom-glassware/custom-glassware.component').then(m => m.CustomGlasswareComponent),
  },
  {
    path: 'privacy',
    loadComponent: () => import('./features/privacy/privacy.component').then(m => m.PrivacyComponent),
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components/not-found/not-found.component').then(m => m.NotFoundComponent),
  },
];
