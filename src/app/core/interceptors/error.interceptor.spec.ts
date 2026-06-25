import { TestBed } from '@angular/core/testing';
import { HttpRequest, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { errorInterceptor } from './error.interceptor';
import { NotificationService } from '../services/notification.service';

describe('errorInterceptor', () => {
  let mockNotif: jasmine.SpyObj<NotificationService>;

  beforeEach(() => {
    mockNotif = jasmine.createSpyObj('NotificationService', ['error']);
    TestBed.configureTestingModule({
      providers: [{ provide: NotificationService, useValue: mockNotif }],
    });
  });

  it('should pass through successful requests', () => {
    const req = new HttpRequest('GET', '/test');
    const next = jasmine.createSpy('next').and.returnValue(of(new HttpResponse({ status: 200 })));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(req, next).subscribe();
    });

    expect(mockNotif.error).not.toHaveBeenCalled();
  });

  it('should call notificationService.error() on HTTP error', () => {
    const req = new HttpRequest('GET', '/test');
    const errResp = new HttpErrorResponse({ status: 500, statusText: 'Server Error' });
    const next = jasmine.createSpy('next').and.returnValue(throwError(() => errResp));

    TestBed.runInInjectionContext(() => {
      errorInterceptor(req, next).subscribe({ error: () => {} });
    });

    expect(mockNotif.error).toHaveBeenCalled();
  });
});
