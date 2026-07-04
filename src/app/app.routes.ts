import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { AuthService } from './core/services/auth-service';

export const routes: Routes = [
  {
    path: 'employees',
    title: 'Mosali - Mes Employés',
    loadComponent: () => import('./ui/home/home'),
    canActivate: [() => inject(AuthService).isLoggin],
  },
  {
    path: 'login',
    title: 'Mosali - Connexion',
    loadComponent: () => import('./ui/login/login'),
  },
  {
    path: 'add-employee',
    title: 'Mosali - Nouveau Employé',
    loadComponent: () => import('./ui/add-employee/add-employee'),
    canActivate: [() => inject(AuthService).isLoggin],
  },
  {
    path: 'employee/:id',
    loadComponent: () => import('./ui/detail-employee/detail-employee'),
    canActivate: [() => inject(AuthService).isLoggin],
  },
  {
    path: '404',
    title: 'Page Non Trouvée',
    loadComponent: () => import('./ui/page-not-found/page-not-found'),
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'employees',
  },
  {
    path: '**',
    redirectTo: '404',
  },
];
