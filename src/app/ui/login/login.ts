import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { authDataInterface, AuthService } from '../../core/services/auth-service';


@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export default class Login {
  private router: Router = inject(Router);
  private authService: AuthService = inject(AuthService);
  private authData: authDataInterface = {
    name: 'admin',
    email: 'admin@gmail.com',
    password: '123456',
  };

  onLoggin() {
    this.authService.login(this.authData);
    this.router.navigate(['/']);
  }
}
