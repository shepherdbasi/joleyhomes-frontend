import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MaterialModule } from '../material/material.module';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [RouterLink, MaterialModule],
  template: `
    <div class="container">
      <mat-icon class="icon">lock</mat-icon>
      <h1>Access Denied</h1>
      <p>You do not have permission to view this page.</p>
      <button mat-raised-button color="primary" routerLink="/">Go Home</button>
    </div>
  `,
  styles: [`
    .container { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; gap: 16px; }
    .icon { font-size: 64px; height: 64px; width: 64px; color: #e53935; }
    h1 { margin: 0; }
    p { color: #757575; margin: 0; }
  `]
})
export class UnauthorizedComponent {}
