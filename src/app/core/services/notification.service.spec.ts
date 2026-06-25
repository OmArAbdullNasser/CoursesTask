import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NotificationService, Toast } from './notification.service';

describe('NotificationService', () => {
  let service: NotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [NotificationService] });
    service = TestBed.inject(NotificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('show() should add a toast to toasts$', () => {
    let toasts: Toast[] = [];
    service.toasts$.subscribe(t => (toasts = t));
    service.show('Hello', 'info');
    expect(toasts.length).toBe(1);
    expect(toasts[0].message).toBe('Hello');
    expect(toasts[0].type).toBe('info');
  });

  it('success() should add toast with type "success"', () => {
    let toasts: Toast[] = [];
    service.toasts$.subscribe(t => (toasts = t));
    service.success('Done!');
    expect(toasts[0].type).toBe('success');
  });

  it('error() should add toast with type "error"', () => {
    let toasts: Toast[] = [];
    service.toasts$.subscribe(t => (toasts = t));
    service.error('Failed');
    expect(toasts[0].type).toBe('error');
  });

  it('warning() should add toast with type "warning"', () => {
    let toasts: Toast[] = [];
    service.toasts$.subscribe(t => (toasts = t));
    service.warning('Watch out');
    expect(toasts[0].type).toBe('warning');
  });

  it('info() should add toast with type "info"', () => {
    let toasts: Toast[] = [];
    service.toasts$.subscribe(t => (toasts = t));
    service.info('FYI');
    expect(toasts[0].type).toBe('info');
  });

  it('dismiss(id) should remove the toast', () => {
    let toasts: Toast[] = [];
    service.toasts$.subscribe(t => (toasts = t));
    service.show('Test', 'info');
    const id = toasts[0].id;
    service.dismiss(id);
    expect(toasts.length).toBe(0);
  });

  it('show() should auto-dismiss after duration', fakeAsync(() => {
    let toasts: Toast[] = [];
    service.toasts$.subscribe(t => (toasts = t));
    service.show('Auto dismiss', 'info', 1000);
    expect(toasts.length).toBe(1);
    tick(1000);
    expect(toasts.length).toBe(0);
  }));
});
