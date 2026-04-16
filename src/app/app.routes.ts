import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'bar',
    loadChildren: () => import('./features/bar/bar.routes'),
  },
  {
    path: '',
    redirectTo: 'bar',
    pathMatch: 'full',
  },
];
