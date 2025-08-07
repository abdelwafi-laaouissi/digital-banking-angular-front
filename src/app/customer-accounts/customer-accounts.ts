import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {Customer} from '../model/Customer';
import {CustomerService} from '../services/customer';
import {HttpClientModule} from '@angular/common/http';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-customer-accounts',
  imports: [HttpClientModule,CommonModule ,ReactiveFormsModule],
  templateUrl: './customer-accounts.html',
  styleUrl: './customer-accounts.css'
})
export class CustomerAccountsComponent  implements OnInit {
  customerId!: string;
  customer!: Customer;
  accounts: any=[];
  customerName !: String;
  errorMessage !: string;
  constructor(private route: ActivatedRoute,private router: Router, private customerService: CustomerService) {
    this.customerId = this.route.snapshot.params['id'];
    this.customer = this.router.getCurrentNavigation()?.extras.state as Customer;
    this.customerService.getAccountsOfCustomer(parseInt(this.customerId)).subscribe({
      next: (data: any) => {
        console.log(data);
        this.accounts = data;
      },
      error: (err: any) => {
        console.log(err);
      }
    });
    this.customerService.getOneCustomer(parseInt(this.customerId)).subscribe({
      next: (data: any) => {
        this.customerName = data.name + '(' + data.email + ')';
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }
  ngOnInit() {
  }
  viewOperations(account: any) {
    this.router.navigateByUrl("/admin/one-account/" + account.id);
  }
}
