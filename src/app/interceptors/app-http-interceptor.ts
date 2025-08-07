import {HttpEvent, HttpHandler, HttpInterceptorFn, HttpRequest} from '@angular/common/http';


import {inject, Injectable} from '@angular/core';
import {catchError, Observable, throwError} from 'rxjs';
import {Auth} from '../services/auth';


//@Injectable()
// @ts-ignore
/*
export class AppHttpInterceptor implements HttpInterceptorFn {
  constructor(private authServic:Auth) {
  }
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    /!*if (!request.url.includes("/auth/login")) {
      console.log(this.authServic.accessToken)
      let newRequest = request.clone({
        headers: request.headers.set('Authorization','Bearer '+this.authServic.accessToken)
      })
      return next.handle(newRequest);
    }else
    {
      console.log("tttttttttttttttttttttttttttttttttt")
      return next.handle(request);
    }*!/
    if (!request.url.includes("/auth/login")) {
      const token = localStorage.getItem("access_token");
      if (token) {
        const newRequest = request.clone({
          headers: request.headers.set('Authorization', 'Bearer ' + token)
        });
        return next.handle(newRequest);
      }
    }

    return next.handle(request);

  }
}
*/
export const AppHttpInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem("access_token");
   const authService =inject(Auth)
  if (token && !req.url.includes("/auth/login")) {
    const cloned = req.clone({
      headers: req.headers.set('Authorization', 'Bearer ' + token)
    });
    return next(cloned).pipe(
      catchError(err => {
        if (err.status==401){
          authService.logout();
        }
        return throwError(err.message);
      })
    );
  }else return next(req);

};
