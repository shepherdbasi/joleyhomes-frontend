import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export function roleGuard(...allowedRoles: string[]): CanActivateFn {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    const hasAccess = allowedRoles.some(role => auth.hasRole(role));
    if (!hasAccess) {
      router.navigate(['/unauthorized']);
    }
    return hasAccess;
  };
}
