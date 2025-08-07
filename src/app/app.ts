import {Component, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Auth} from './services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected title = 'digital-banking-web';

  constructor(private authService : Auth) {
  }
  ngOnInit() {
    this.authService.loadJwtTokenFromLocalStorage();
  }
}
