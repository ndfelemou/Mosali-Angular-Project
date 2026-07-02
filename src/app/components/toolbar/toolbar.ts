import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth-service';

@Component({
  selector: 'app-toolbar',
  imports: [],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.scss',
})
export class Toolbar {
  private router = inject(Router);
  private authService: AuthService = inject(AuthService);

  //
  onLoggOut() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
