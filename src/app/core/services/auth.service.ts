import { Injectable, signal } from '@angular/core';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Use a signal so changes are instantly reflected across the UI
  readonly currentUser = signal<AuthUser>({
    id: 1,
    name: 'Omar Admin',
    email: 'admin@coursedash.com',
    role: 'admin',
    token: 'mock-jwt-token-admin-12345',
  });

  getCurrentUser(): AuthUser {
    return this.currentUser();
  }

  // Helper method to toggle roles for testing UI reactivity
  toggleRole(): void {
    this.currentUser.update(user => {
      const isCurrentlyAdmin = user.role === 'admin';
      return {
        ...user,
        name: isCurrentlyAdmin ? 'Standard User' : 'Omar Admin',
        role: isCurrentlyAdmin ? 'user' : 'admin'
      };
    });
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
