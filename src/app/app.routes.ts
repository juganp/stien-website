import { Routes } from '@angular/router';
import { SITE_DESCRIPTION, SITE_NAME } from './core/page-meta';

export const routes: Routes = [
  {
    path: '',
    title: `${SITE_NAME} | Laboratory glassware since 2000`,
    data: { description: SITE_DESCRIPTION },
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
  },
  { path: 'products', redirectTo: 'catalogue' },
  {
    path: 'catalogue',
    title: `Catalogue | ${SITE_NAME}`,
    data: { description: 'Explore the product range. Search by product name or code and narrow by category.' },
    loadComponent: () => import('./features/catalogue/catalogue.component').then(m => m.CatalogueComponent),
  },
  {
    path: 'catalogue/:id',
    loadComponent: () => import('./features/product/product.component').then(m => m.ProductComponent),
  },
  {
    path: 'enquiry',
    title: `Enquiry | ${SITE_NAME}`,
    data: { description: 'Tell us what you need. You receive a reference number and an acknowledgement email.' },
    loadComponent: () => import('./features/enquiry/enquiry.component').then(m => m.EnquiryComponent),
  },
  {
    path: 'custom-glassware',
    title: `Custom lab glassware | ${SITE_NAME}`,
    data: {
      description:
        'Need a change to standard lab glassware? Share what you want to adapt for your laboratory or research setup.',
    },
    loadComponent: () =>
      import('./features/custom-glassware/custom-glassware.component').then(m => m.CustomGlasswareComponent),
  },
  {
    path: 'privacy',
    title: `Privacy notice | ${SITE_NAME}`,
    data: { description: 'How Stien Glassware and Equipments handles personal information on this website and in its dealings with customers.' },
    loadComponent: () => import('./features/privacy/privacy.component').then(m => m.PrivacyComponent),
  },
  {
    path: '**',
    title: `Page not found | ${SITE_NAME}`,
    data: { unlisted: true },
    loadComponent: () => import('./shared/components/not-found/not-found.component').then(m => m.NotFoundComponent),
  },
];
