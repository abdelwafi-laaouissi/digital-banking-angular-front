import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {AccountsService} from '../services/accounts';
import {accountDetails} from '../model/account.model';
import {catchError, Observable, throwError} from 'rxjs';
import {AsyncPipe, CommonModule, DecimalPipe} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {Auth} from '../services/auth';

@Component({
  selector: 'app-accounts',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AsyncPipe,
    HttpClientModule,
    DecimalPipe
  ],
  templateUrl: './accounts.html',
  styleUrl: './accounts.css'
})
export class Accounts {
  accountFormGroup!: FormGroup;
  currentPage : number=0;
  pageSize:number = 5;
  accountObservable !: Observable<accountDetails>;
  operationFormGroup!: FormGroup;
  errorMessage !: string;
  constructor(private fb :FormBuilder,private accountService:AccountsService,public authService :Auth) {
  }
  ngOnInit() {
    this.accountFormGroup = this.fb.group({
      accountId:this.fb.control(''),
    });
    this.operationFormGroup = this.fb.group({
      operationType:this.fb.control(null),
      amount:this.fb.control(0),
      description:this.fb.control(null),
      accountDestination:this.fb.control(null),
    })
  }
  handleSearchAccount() {
    let accountId : string = this.accountFormGroup.value.accountId;
    this.accountObservable = this.accountService.getAccount(accountId,this.currentPage,this.pageSize).pipe(
      catchError(err => {
        this.errorMessage=err.message;
        return throwError(err);
      })
    );
  }

  gotoPage(page: number) {
    this.currentPage = page;
    this.handleSearchAccount();
  }

  handleAccountOperation() {
    let accountId : string = this.accountFormGroup.value.accountId;
    let operationType = this.operationFormGroup.value.operationType;
    let amount: number = this.operationFormGroup.value.amount;
    let description : string = this.operationFormGroup.value.description;
    let accountDestination  = this.operationFormGroup.value.accountDestination
    if (operationType =='DEBIT'){
      this.accountService.debit(accountId,amount,description).subscribe({
          next: (data) => {
            alert("Successfully debit");
            this.operationFormGroup.reset();
            this.handleSearchAccount()
          },
          error: (error) => {
          console.log(error);
        }
      });
    }else if (operationType =='CREDIT'){
      this.accountService.credit(accountId,amount,description).subscribe({
        next: (data) => {
          alert("Successfully credit");
          this.operationFormGroup.reset();
          this.handleSearchAccount()
        },
        error: (error) => {
          console.log(error);
        }
      });

    }else if (operationType =='TRANSFER'){
      this.accountService.transfer(accountId,accountDestination,amount,description).subscribe({
        next: (data) => {
          alert("Successfully transfer ");
          this.operationFormGroup.reset();
          this.handleSearchAccount()
        },
        error: (error) => {
          console.log(error);
        }
      })

    }

  }
}
