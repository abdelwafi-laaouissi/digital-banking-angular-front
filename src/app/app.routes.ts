import { Routes } from '@angular/router';
import {Customers} from './customers/customers';
import {Accounts} from './accounts/accounts';
import {NewCustomer} from './new-customer/new-customer';
import {CustomerAccountsComponent} from './customer-accounts/customer-accounts';
import {OneAccount} from './one-account/one-account';
import {Login} from './login/login';
import {AdminTemplate} from './admin-template/admin-template';
import {authenticationGuard} from './guards/authentication-guard';
import {authorizationGuard} from './guards/authorization-guard';
import {NotAuthorized} from './not-authorized/not-authorized';

export const routes: Routes = [
  {path :"login", component : Login},
  { path: '', redirectTo: '/login', pathMatch: 'full' },  // route par défaut
  {path : 'admin', component : AdminTemplate , canActivate: [authenticationGuard] ,
    children:[
      {path :"customers", component : Customers},
      {path :"accounts", component:Accounts},
      {path :"new-customer", component:NewCustomer, canActivate: [authorizationGuard], data:{role:"ADMIN"}},
      {path :"customer-accounts/:id", component:CustomerAccountsComponent},
      {path :"one-account/:id", component:OneAccount},
      {path :"notAuthorized", component:NotAuthorized},
      { path: '**', redirectTo: 'customers' } // route inconnue
    ]},


];
