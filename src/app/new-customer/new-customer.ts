import { Component } from '@angular/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {CustomerService} from '../services/customer';
import {Customers} from '../customers/customers';
import {Customer} from '../model/Customer';
import {NgIf} from '@angular/common';
import {Route, Router, RouterLink, Routes} from '@angular/router';

@Component({
  selector: 'app-new-customer',
  imports: [
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './new-customer.html',
  styleUrl: './new-customer.css'
})
export class NewCustomer {
  newCustomerFormGroup!: FormGroup;
  constructor(private  fb:FormBuilder ,private customerService: CustomerService,private router:Router) {
  }
  ngOnInit() {
    this.newCustomerFormGroup = this.fb.group({
      name: new FormControl(null,[Validators.required,Validators.minLength(4)]),
      email: new FormControl(null,[Validators.required,Validators.email]),
    })
  }

  handleSaveCustomer() {
    let customer:Customer = this.newCustomerFormGroup.value;
    this.customerService.saveCustomer(customer).subscribe({
      next:data => {
        alert("Customer saved successfully");
        //this.newCustomerFormGroup.reset();
        this.router.navigateByUrl("/customers");

      },
      error: err => {
        console.log(err);
      }
    })
  }
}
