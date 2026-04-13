import { Routes } from '@angular/router';
import { MsalGuard } from '@azure/msal-angular';
import { ShellComponent } from './layout/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    canActivate: [MsalGuard],
    children: [
      { path: '', redirectTo: 'projects', pathMatch: 'full' },
      {
        path: 'projects',
        loadComponent: () => import('./features/projects/projects.component').then(m => m.ProjectsComponent)
      },
      {
        path: 'units',
        loadComponent: () => import('./features/units/units.component').then(m => m.UnitsComponent)
      },
      {
        path: 'contractors',
        loadComponent: () => import('./features/contractors/contractors.component').then(m => m.ContractorsComponent)
      },
      {
        path: 'milestones',
        loadComponent: () => import('./features/milestones/milestones.component').then(m => m.MilestonesComponent)
      },
      {
        path: 'documents',
        loadComponent: () => import('./features/documents/documents.component').then(m => m.DocumentsComponent)
      },
      {
        path: 'market-data',
        loadComponent: () => import('./features/market-data/market-data.component').then(m => m.MarketDataComponent)
      }
    ]
  },
  {
    path: 'unauthorized',
    loadComponent: () => import('./shared/components/unauthorized.component').then(m => m.UnauthorizedComponent)
  },
  { path: '**', redirectTo: '' }
];
