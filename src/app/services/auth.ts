import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {jwtDecode} from 'jwt-decode';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  isAuthenticated: boolean=false;
  role : any;
  username : any;
  accessToken!: any;
  constructor(private http:HttpClient ,private router:Router) {
  }

  public login(username: string, password: string){
    let options={
      headers: new HttpHeaders().set("Content-Type", "application/x-www-form-urlencoded")
    }
    let params = new HttpParams()
      .set('username', username).set('password', password);
    return this.http.post("http://localhost:8087/auth/login",params,options)
  }

  loadProfile(data: Object) {
    this.isAuthenticated = true;
    // @ts-ignore
    this.accessToken = data["access-token"];
    localStorage.setItem("access_token", this.accessToken);
    let decodedJwt:any =jwtDecode(this.accessToken);
    this.username = decodedJwt.sub;
    this.role = decodedJwt.scope;
    //console.log(this.role+"----------"+this.username);
    //console.log(this.accessToken);
  }

  logout() {
    this.isAuthenticated = false;
    this.accessToken = undefined;
    this.username = undefined;
    this.role = undefined;
    localStorage.removeItem("access_token");
    this.router.navigateByUrl('/login');

  }

  loadJwtTokenFromLocalStorage() {
    if(typeof window!=='undefined'){
      let token = localStorage.getItem("access_token");
      if (token) {
        this.loadProfile({"access-token": token});
        this.router.navigateByUrl('/admin/customers');
      }
    }

  }
}
