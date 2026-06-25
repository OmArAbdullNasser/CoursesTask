import { TestBed } from '@angular/core/testing';
import { HttpRequest, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { authInterceptor } from './auth.interceptor';
import { AuthService } from '../services/auth.service';

describe('authInterceptor', () => {
  let mockAuthService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    mockAuthService = jasmine.createSpyObj('AuthService', ['getToken']);
    TestBed.configureTestingModule({
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    });
  });

  it('should attach Authorization header when token exists', () => {
    mockAuthService.getToken.and.returnValue('my-token');
    const req = new HttpRequest('GET', '/test');
    let capturedReq: HttpRequest<any> | undefined;
    const next = jasmine.createSpy('next').and.callFake((r: HttpRequest<any>) => {
      capturedReq = r;
      return of(new HttpResponse({ status: 200 }));
    });

    TestBed.runInInjectionContext(() => {
      authInterceptor(req, next).subscribe();
    });

    expect(capturedReq?.headers.get('Authorization')).toBe('Bearer my-token');
  });

  it('should NOT attach header when no token', () => {
    mockAuthService.getToken.and.returnValue(null);
    const req = new HttpRequest('GET', '/test');
    let capturedReq: HttpRequest<any> | undefined;
    const next = jasmine.createSpy('next').and.callFake((r: HttpRequest<any>) => {
      capturedReq = r;
      return of(new HttpResponse({ status: 200 }));
    });

    TestBed.runInInjectionContext(() => {
      authInterceptor(req, next).subscribe();
    });

    expect(capturedReq?.headers.has('Authorization')).toBeFalse();
  });
});
