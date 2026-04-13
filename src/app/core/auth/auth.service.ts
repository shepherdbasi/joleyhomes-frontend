import { Injectable, inject } from '@angular/core';
import { MsalService } from '@azure/msal-angular';
import { AccountInfo } from '@azure/msal-browser';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private msal = inject(MsalService);

  get account(): AccountInfo | null {
    return this.msal.instance.getActiveAccount();
  }

  get displayName(): string {
    return this.account?.name ?? '';
  }

  get roles(): string[] {
    const claims = this.account?.idTokenClaims as Record<string, unknown> | undefined;
    const roles = claims?.['roles'];
    return Array.isArray(roles) ? (roles as string[]) : [];
  }

  hasRole(role: string): boolean {
    return this.roles.includes(role);
  }

  login(): void {
    this.msal.loginRedirect({ scopes: [environment.msalConfig.apiScope] });
  }

  logout(): void {
    this.msal.logoutRedirect();
  }
}
