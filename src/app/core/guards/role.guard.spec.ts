import { TestBed } from '@angular/core/testing';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { roleGuard } from './role.guard';
import { AuthService } from '../services/auth.service';

describe('roleGuard', () => {
  let router: Router;
  let mockAuthService: jasmine.SpyObj<AuthService>;
  const mockState = {} as RouterStateSnapshot;

  beforeEach(() => {
    mockAuthService = jasmine.createSpyObj('AuthService', ['getCurrentUser']);

    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    });
    router = TestBed.inject(Router);
    spyOn(router, 'navigate');
  });

  it('should return true when user role matches allowed roles', () => {
    mockAuthService.getCurrentUser.and.returnValue({
      id: 1, name: 'Admin', email: 'a@b.com', role: 'admin', token: 'tok',
    });
    const route = { data: { roles: ['admin'] } } as unknown as ActivatedRouteSnapshot;
    const result = TestBed.runInInjectionContext(() => roleGuard(route, mockState));
    expect(result).toBeTrue();
  });

  it('should return false and redirect when role does not match', () => {
    mockAuthService.getCurrentUser.and.returnValue({
      id: 1, name: 'User', email: 'u@b.com', role: 'user', token: 'tok',
    });
    const route = { data: { roles: ['admin'] } } as unknown as ActivatedRouteSnapshot;
    const result = TestBed.runInInjectionContext(() => roleGuard(route, mockState));
    expect(result).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/unauthorized']);
  });

  it('should return false when no user is logged in', () => {
    mockAuthService.getCurrentUser.and.returnValue(null as any);
    const route = { data: { roles: ['admin'] } } as unknown as ActivatedRouteSnapshot;
    const result = TestBed.runInInjectionContext(() => roleGuard(route, mockState));
    expect(result).toBeFalse();
  });
});
