import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../shared/material/material.module';

@Component({
  selector: 'app-market-data',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  template: `
    <div class="page-header">
      <h1>Market Data</h1>
    </div>
    <mat-card><mat-card-content><p class="placeholder">Market data snapshots will be loaded here.</p></mat-card-content></mat-card>
  `,
  styles: [`.page-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;}h1{margin:0;font-size:1.5rem;font-weight:500;}.placeholder{color:#757575;}`]
})
export class MarketDataComponent {}
