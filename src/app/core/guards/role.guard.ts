import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Functional role guard (Angular 19 style).
 * Usage in route config:
 *   canActivate: [roleGuard],
 *   data: { roles: ['admin'] }
 */
export const roleGuard: CanActivateFn = (route, _state) => {
  const router      = inject(Router);
  const authService = inject(AuthService);

  const allowedRoles: string[] = route.data?.['roles'] ?? [];
  const currentUser             = authService.getCurrentUser();

  if (currentUser && allowedRoles.includes(currentUser.role)) {
    return true;
  }

  router.navigate(['/unauthorized']);
  return false;
};
