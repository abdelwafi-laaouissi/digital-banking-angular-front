import {Component, OnInit} from '@angular/core';
import {HttpClientModule} from '@angular/common/http';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {catchError, Observable, throwError} from 'rxjs';
import {accountDetails} from '../model/account.model';
import {ActivatedRoute} from '@angular/router';
import {AccountsService} from '../services/accounts';
// @ts-ignore
import Swal from 'sweetalert2';
import {Auth} from '../services/auth';

@Component({
  selector: 'app-one-account',
  imports: [HttpClientModule,CommonModule ,ReactiveFormsModule],
  templateUrl: './one-account.html',
  styleUrl: './one-account.css'
})
export class OneAccount implements OnInit {
  accountFormGroup!: FormGroup;
  currentPage: number = 0;
  pageSize: number = 5;
  accountObservable!: Observable<accountDetails>
  operationFromGroup!: FormGroup;
  errorMessage!: string;
  accountId: any;

  constructor(private route: ActivatedRoute, private fb: FormBuilder, private accountService: AccountsService ,public authService:Auth) {
  }
  ngOnInit(): void {
    this.accountFormGroup = this.fb.group({
      accountId: this.fb.control('')
    });
    this.operationFromGroup = this.fb.group({
      operationType: this.fb.control(null),
      amount: this.fb.control(0),
      description: this.fb.control(null),
      accountDestination: this.fb.control(null)
    })

    this.searchAccount();

  }
  searchAccount() {
    this.accountId= this.route.snapshot.params['id'];
    this.accountObservable = this.accountService.getAccount(this.accountId, this.currentPage, this.pageSize).pipe(
      catchError(err => {
        this.errorMessage = err.message;
        return throwError(err);
      })
    );
  }

  gotoPage(page: number) {
    this.currentPage = page;
    this.searchAccount();
  }
  handleAccountOperation() {
    let accountId: string = this.accountId;
    let operationType = this.operationFromGroup.value.operationType;
    let amount: number = this.operationFromGroup.value.amount;
    let description: string = this.operationFromGroup.value.description;
    let accountDestination: string = this.operationFromGroup.value.accountDestination;

    if(operationType=='DEBIT'){
      this.accountService.debit(accountId,amount,description).subscribe(
        {
          next: data => {
            Swal.fire({
              position: 'center',
              icon: 'success',
              title: "The debit operation has been successfully executed !",
              showConfirmButton: false,
              timer: 2500
            });
            this.searchAccount();
            this.accountFormGroup.reset();
          },
          error: err => {
          }
        }
      );
    }else if(operationType=='CREDIT'){
      this.accountService.credit(accountId,amount,description).subscribe(
        {
          next: data => {
            Swal.fire({
              position: 'center',
              icon: 'success',
              title: "The credit operation has been successfully executed !",
              showConfirmButton: false,
              timer: 2500
            });
            this.searchAccount();
            this.accountFormGroup.reset();
          },
          error: err => {
          }
        }
      );
    }else if(operationType=='TRANSFER'){
      this.accountService.transfer(accountDestination,accountId,amount,description).subscribe(
        {
          next: data => {
            Swal.fire({
              position: 'center',
              icon: 'success',
              title: "The transfer operation has been successfully executed !",
              showConfirmButton: false,
              timer: 2500
            });
            this.searchAccount();
            this.accountFormGroup.reset();
          },
          error: err => {
          }
        }
      );
    }
  }
}
