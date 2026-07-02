import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface authDataInterface {
  name: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);
  private authData!: authDataInterface;

  //
  isLoggin = () => {
    if (localStorage.getItem('logged')) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  };

  //
  login = (payload: authDataInterface) => {
    this.authData = payload;
    console.log('login payload', this.authData);
    localStorage.setItem('user', JSON.stringify(this.authData));
    localStorage.setItem('logged', 'true');
  };

  // l
  logout = () => {
    localStorage.removeItem('logged');
    localStorage.removeItem('user');
  }
}
