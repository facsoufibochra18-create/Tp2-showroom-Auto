import { Routes } from '@angular/router';
import { App } from './app';

export const routes: Routes = [
  { path: '', component: App, title: 'Home - Showroom Auto' },
  // Vous pourriez ajouter une page détail séparée ici plus tard
  { path: '**', redirectTo: '' }
];