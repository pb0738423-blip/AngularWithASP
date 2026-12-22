import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Weather } from './weather/weather';
import { Pizza } from './pizza/pizza';
import { Orders } from './orders/orders';
import { Dashboard } from './dashboard/dashboard';

const routes: Routes = [
  { path: '', redirectTo: 'weather', pathMatch: 'full' },
  { path: 'weather', component: Weather },
  { path: 'pizza', component: Pizza },
  { path: 'orders', component: Orders },
  { path: 'dashboard', component: Dashboard },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
