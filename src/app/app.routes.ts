import { Routes } from '@angular/router';
import { ContactComponent } from './contact-component/contact-component';

export const routes: Routes = [
  {
    path: 'about',
   loadComponent: () => import('./home-component/home-component').then(m => m.HomeComponent),
    title: "About"
  },
  {
    path: '',
    loadComponent: () => import('./home-component/home-component').then(m => m.HomeComponent),
    title: "About"
  },
  {
    path: 'work',
    loadComponent: () => import('./work-component/work-component').then(m => m.WorkComponent),
    title: "Work"
  },
  {
    path: 'blog',
    loadComponent: () => import('./blog-component/blog-component').then(m => m.BlogComponent),
    title: "Blog"
  },
  {
    path: 'blog/:slug',
    loadComponent: () => import('./blog-detail-component/blog-detail-component').then(m => m.BlogDetailComponent),
    title: "Blog Post"
  },
  {
    path: 'contact',
    loadComponent: () => import('./contact-component/contact-component').then(m=> m.ContactComponent),
    title: "Contact"
  }
];
