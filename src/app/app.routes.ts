import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { FlowersComponent } from './flowers/flowers.component';
import { BuyComponent } from './buy/buy.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'home', component: HomeComponent },
    { path: 'flowers', component: FlowersComponent },
    { path: 'buy', component: BuyComponent },
];
