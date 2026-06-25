import { TestBed } from '@angular/core/testing';
import { LoadingService } from './loading.service';

describe('LoadingService', () => {
  let service: LoadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [LoadingService] });
    service = TestBed.inject(LoadingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loading$ should initially be false', () => {
    let loading = true;
    service.loading$.subscribe(l => (loading = l));
    expect(loading).toBeFalse();
  });

  it('show() should set loading$ to true', () => {
    let loading = false;
    service.loading$.subscribe(l => (loading = l));
    service.show();
    expect(loading).toBeTrue();
  });

  it('hide() should set loading$ to false', () => {
    let loading = false;
    service.loading$.subscribe(l => (loading = l));
    service.show();
    service.hide();
    expect(loading).toBeFalse();
  });

  it('multiple show() calls require equal hide() calls before false', () => {
    let loading = false;
    service.loading$.subscribe(l => (loading = l));
    service.show();
    service.show();
    service.hide();
    expect(loading).toBeTrue(); // Still one pending
    service.hide();
    expect(loading).toBeFalse();
  });

  it('hide() should never go below 0', () => {
    let loading = true;
    service.loading$.subscribe(l => (loading = l));
    service.hide();
    service.hide();
    service.hide();
    expect(loading).toBeFalse();
  });
});
