import { Component, inject, OnInit, signal } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../shared/material/material.module';
import { AuthService } from '../core/auth/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  roles: string[];
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, MaterialModule],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss'
})
export class ShellComponent implements OnInit {
  auth = inject(AuthService);
  private breakpoints = inject(BreakpointObserver);

  isMobile = signal(false);
  sidenavOpened = signal(true);

  readonly navItems: NavItem[] = [
    { label: 'Projects',    icon: 'business',         route: '/projects',    roles: ['Admin','ProjectManager','SiteEngineer','Contractor','FinanceAnalyst'] },
    { label: 'Units',       icon: 'apartment',        route: '/units',       roles: ['Admin','ProjectManager','SiteEngineer'] },
    { label: 'Contractors', icon: 'engineering',      route: '/contractors', roles: ['Admin','ProjectManager'] },
    { label: 'Milestones',  icon: 'flag',             route: '/milestones',  roles: ['Admin','ProjectManager','SiteEngineer'] },
    { label: 'Documents',   icon: 'folder',           route: '/documents',   roles: ['Admin','ProjectManager','SiteEngineer','Contractor'] },
    { label: 'Market Data', icon: 'trending_up',      route: '/market-data', roles: ['Admin','FinanceAnalyst'] }
  ];

  get visibleNavItems(): NavItem[] {
    return this.navItems.filter(item =>
      item.roles.some(role => this.auth.hasRole(role))
    );
  }

  ngOnInit(): void {
    this.breakpoints.observe([Breakpoints.Handset, Breakpoints.TabletPortrait])
      .subscribe(result => {
        this.isMobile.set(result.matches);
        this.sidenavOpened.set(!result.matches);
      });
  }

  toggleSidenav(): void {
    this.sidenavOpened.update(v => !v);
  }
}
