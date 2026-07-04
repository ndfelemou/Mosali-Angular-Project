import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';

@Component({
  selector: 'app-toolbar',
  imports: [],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.scss',
})
export class Toolbar {
  private authService: AuthService = inject(AuthService);
  private router = inject(Router);
  //
  onLoggOut() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
