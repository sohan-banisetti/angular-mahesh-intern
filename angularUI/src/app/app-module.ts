import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HomePage } from './components/home-page/home-page';
import { PricingPage } from './components/pricing-page/pricing-page';
import { GetPage } from './components/get-page/get-page';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Neonplus } from './components/neonplus/neonplus';
import { Home } from './components/neonfolder/home/home';
import { Nav } from './components/neonfolder/nav/nav';
import { Footer2 } from './components/neonfolder/footer2/footer2';
import { Login } from './components/neonfolder/login/login';
import { Counter } from './components/counter/counter';
import { FormsModule } from '@angular/forms';
import { Error } from './components/neonfolder/error/error';
import { ShoppingList } from './components/shopping-list/shopping-list';
import { ProductList } from './components/product-list/product-list';
@NgModule({
  declarations: [
    App,
    HomePage,
    PricingPage,
    GetPage,
    Header,
    Footer,
    Neonplus,
    Home,
    Nav,
    Footer2,
    Login,
    Counter,
    Error,
    ShoppingList,
    ProductList
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
