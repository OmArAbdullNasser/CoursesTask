import { TestBed } from '@angular/core/testing';
import { HttpRequest, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { loadingInterceptor } from './loading.interceptor';
import { LoadingService } from '../services/loading.service';

describe('loadingInterceptor', () => {
  let mockLoading: jasmine.SpyObj<LoadingService>;

  beforeEach(() => {
    mockLoading = jasmine.createSpyObj('LoadingService', ['show', 'hide']);
    TestBed.configureTestingModule({
      providers: [{ provide: LoadingService, useValue: mockLoading }],
    });
  });

  it('should call loadingService.show() and hide() on success', () => {
    const req = new HttpRequest('GET', '/test');
    const next = jasmine.createSpy('next').and.returnValue(of(new HttpResponse({ status: 200 })));

    TestBed.runInInjectionContext(() => {
      loadingInterceptor(req, next).subscribe();
    });

    expect(mockLoading.show).toHaveBeenCalled();
    expect(mockLoading.hide).toHaveBeenCalled();
  });

  it('should call loadingService.hide() even on error (finalize)', () => {
    const req = new HttpRequest('GET', '/test');
    const errResp = new HttpErrorResponse({ status: 500 });
    const next = jasmine.createSpy('next').and.returnValue(throwError(() => errResp));

    TestBed.runInInjectionContext(() => {
      loadingInterceptor(req, next).subscribe({ error: () => {} });
    });

    expect(mockLoading.show).toHaveBeenCalled();
    expect(mockLoading.hide).toHaveBeenCalled();
  });
});
