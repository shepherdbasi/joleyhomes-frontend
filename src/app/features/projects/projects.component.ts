import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../shared/material/material.module';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  template: `
    <div class="page-header">
      <h1>Projects</h1>
      <button mat-raised-button color="primary">
        <mat-icon>add</mat-icon> New Project
      </button>
    </div>
    <mat-card>
      <mat-card-content>
        <p class="placeholder">Project list will be loaded here.</p>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    h1 { margin: 0; font-size: 1.5rem; font-weight: 500; }
    .placeholder { color: #757575; }
  `]
})
export class ProjectsComponent {}
