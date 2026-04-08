import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  rememberMe: boolean = true;

  onSubmit(): void {
    console.log('Login form submitted:', {
      email: this.email,
      password: this.password,
      rememberMe: this.rememberMe
    });
    // Add your login logic here
  }
}
