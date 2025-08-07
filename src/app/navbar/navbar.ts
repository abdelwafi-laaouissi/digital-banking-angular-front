import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {Auth} from '../services/auth';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    NgIf
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
constructor(public auth:Auth, private router:Router) {
}
  logout() {
    this.auth.logout();
    //document.location.reload();
    //this.roles = null;
    //this.router.navigateByUrl("/login");
  }
}
