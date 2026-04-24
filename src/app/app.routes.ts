import { Routes } from '@angular/router';
import { authGuard } from './guard/auth-guard';

export const routes: Routes = [
  {
    path : "",
    redirectTo : "home",
    pathMatch : "full"
  },
  {
    path : "home",
    loadComponent : () => import('./home/home').then(m => m.HomeComponent)

  },
  {
    path : "details",
    loadComponent : () => import('./details/details').then(m => m.Details),

  },
    {
    path : "login",
    loadComponent : () => import('./login/login').then(m => m.Login)

  },
  {
    path : "shop",
    loadComponent : () => import('./shop/shop').then(m => m.Shop),
    canActivate : [authGuard]
  },
{
    path : "**",
    loadComponent : () => import('./error/error').then(m => m.Error)
  },

];




// eager routing 
// lazy loading 