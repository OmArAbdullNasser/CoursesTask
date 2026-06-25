import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

/**
 * Functional auth guard (Angular 19 style).
 * Checks for a mock token in localStorage.
 * In a real app this would delegate to AuthService.
 */
export const authGuard: CanActivateFn = (_route, _state) => {
  const router = inject(Router);

  // For demo purposes, we auto-set a token so the app is always accessible.
  // Remove this line in a real production app.
  if (!localStorage.getItem('token')) {
    localStorage.setItem('token', 'mock-jwt-token-admin-12345');
  }

  const token = localStorage.getItem('token');
  if (token) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
