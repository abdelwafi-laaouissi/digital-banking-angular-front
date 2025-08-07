import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Customer} from '../model/Customer';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  backendHost: string="http://localhost:8087";
  constructor(private http: HttpClient) {  }
  public getCustomers():Observable<Array<Customer>> {
    return this.http.get<Array<Customer>>(this.backendHost+"/customers")
  }
  public searchCustomers(keyword : string):Observable<Array<Customer>> {
    return this.http.get<Array<Customer>>(this.backendHost+"/customers/search?keyword="+keyword)
  }
  public getOneCustomer(id:number):any {
    return this.http.get<any>(this.backendHost+"/customers/"+id)
  }
  public saveCustomer(customer : Customer):Observable<Customer> {
    return this.http.post<Customer>(this.backendHost+"/customers", customer)
  }
  public deleteCustomer(id : number){
    return this.http.delete(this.backendHost+"/customers/"+id)
  }
  public getAccountsOfCustomer(id:number):any{
    return this.http.get<any>(this.backendHost+"/customers/"+id+"/accounts")
  }
}
