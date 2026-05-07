import { Routes } from '@angular/router';

import { Vehiculos } from './components/vehiculos/vehiculos';
import { Login } from './components/login/login';

import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  {
    path: '',
    component: Vehiculos,
    canActivate: [authGuard]
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: '**',
    redirectTo: ''
  }

];