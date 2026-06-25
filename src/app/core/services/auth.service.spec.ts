import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [AuthService] });
    service = TestBed.inject(AuthService);
    localStorage.clear();
  });

  afterEach(() => localStorage.clear());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getCurrentUser() should return mock admin user', () => {
    const user = service.getCurrentUser();
    expect(user.name).toBe('Omar Admin');
    expect(user.role).toBe('admin');
    expect(user.email).toBe('admin@coursedash.com');
  });

  it('getToken() should return token from localStorage', () => {
    localStorage.setItem('token', 'test-token-123');
    expect(service.getToken()).toBe('test-token-123');
  });

  it('getToken() should return null when no token set', () => {
    expect(service.getToken()).toBeNull();
  });
});
