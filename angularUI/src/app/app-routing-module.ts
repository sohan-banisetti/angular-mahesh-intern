import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './components/home-page/home-page';
import { PricingPage } from './components/pricing-page/pricing-page';
import { Neonplus } from './components/neonplus/neonplus';
import { Home } from './components/neonfolder/home/home';
import { Login } from './components/neonfolder/login/login';
import { Counter } from './components/counter/counter';
import { Error } from './components/neonfolder/error/error';
import { ShoppingList } from './components/shopping-list/shopping-list';
import { ProductList } from './components/product-list/product-list';

const routes: Routes = [
  {
    path : '', pathMatch : 'full', redirectTo : 'pricing'
  },
  {
    path: 'home', component: HomePage
  },
  {
    path:'pricing', component: PricingPage
  },
  {
    path : 'counter', component : Counter
  },
  {
    path : 'shopping', component : ShoppingList
  },
  {
    path : 'product', component : ProductList
  },
  {
    path : 'neon', component: Neonplus,
    children : [
      {
        path : 'home', component : Home
      },
      {
        path : 'login', component : Login, data: { hideHeader: true }
      },
      {
        path : '**', component : Error, data: { hideHeader: true }
      },
    ]
  },
  {
    path : '**', component : HomePage
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
