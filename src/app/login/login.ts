import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {Auth} from '../services/auth';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  formLogin!: FormGroup;
  constructor(private fb: FormBuilder , private authservice :Auth,private router:Router) {
  }
  ngOnInit() {
    this.formLogin = this.fb.group({
      username:this.fb.control(""),
      password:this.fb.control("")
    })
  }

  handlelogin() {
    let username = this.formLogin.value.username;
    let password = this.formLogin.value.password;
    this.authservice.login(username, password).subscribe({
      next: data => {
        this.authservice.loadProfile(data);
        this.router.navigateByUrl('/admin');

      },
      error: error => {
        console.log(error);
      }
    })
  }
}
