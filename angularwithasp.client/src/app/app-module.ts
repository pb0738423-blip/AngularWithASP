import { HttpClientModule } from '@angular/common/http';
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Pizza } from './pizza/pizza';
import { Weather } from './weather/weather';
import { Orders } from './orders/orders';
import { Dashboard } from './dashboard/dashboard';
import { Customers } from './customers/customers';
import { AddPizza } from './add-pizza/add-pizza';

@NgModule({
  declarations: [App, Pizza, Weather, Orders, Dashboard, Customers, AddPizza],
  imports: [BrowserModule, HttpClientModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
