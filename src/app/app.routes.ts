import { Routes } from '@angular/router';
import { ErrorComponent } from './error/error.component';

export const routes: Routes = [
   {
    path : "",
    redirectTo : "main",
    pathMatch : "full"
  },
  {
    path : "main",
    loadComponent : () => import("./main/main.component").then(com => com.MainComponent)
  },
  {
    path: "about/:id",
    loadComponent : () => import("./about/about.component").then(com => com.AboutComponent)
  },
  {
    path: "about",
    loadComponent : () => import("./about/about.component").then(com => com.AboutComponent)
  },
  {
    path: "contact",
    loadComponent : () => import("./contact/contact.component").then(com => com.ContactComponent)
  },
  {
    path: "menu",
    loadComponent : () => import("./menu/menu.component").then(com => com.MenuComponent)
  },
  {
    path : "**",
    component : ErrorComponent
  }
];
