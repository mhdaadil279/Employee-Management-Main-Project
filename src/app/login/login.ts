import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  username: string = '';
  password: string = '';

  constructor(private router: Router) {}

  login() {

    if (this.username === 'Aadil' && this.password === '2738') {

      alert('Login Successful!');

      localStorage.setItem('isLoggedIn', 'true');

      this.router.navigate(['/dashboard']);

    } else {

      alert('Invalid Username or Password');

    }

  }
}