import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

interface authData {
  name?: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);
  private authData!: authData;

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
  login = (payload: authData) => {
    this.authData = payload;
    console.log('login payload', this.authData);
    localStorage.setItem('login', JSON.stringify(this.authData));
    localStorage.setItem('logged', 'logged');
  };

  //
  register = (payload: authData) => {
    this.authData = payload;
    console.log('register payload', this.authData);
    localStorage.setItem('register', JSON.stringify(this.authData));
    localStorage.setItem('logged', 'logged');
  };
}
